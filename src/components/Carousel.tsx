// Spec: docs/component-specs/carousel/spec.md. No Base UI primitive (@base-ui/react 1.8.0 has no carousel).
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from 'react';
import './base.css';
import './action.css';
import './Button.css';
import './Carousel.css';
import { Button } from './Button.tsx';
import { Icon } from './Icon.tsx';
import { responsive, spaceValue, type Responsive } from './responsive.ts';

export type CarouselEffect = 'slide' | 'peek' | 'stack' | 'fade';
export type CarouselPerView = 1 | 2 | 3 | 4;
export type CarouselGap = 'none' | '200' | '300' | '400' | '600' | '800';

type CarouselEffectProps =
  | { effect?: 'slide'; perView?: Responsive<CarouselPerView>; gap?: Responsive<CarouselGap> }
  | { effect: 'peek'; perView?: never; gap?: Responsive<CarouselGap> }
  | { effect: 'stack' | 'fade'; perView?: never; gap?: never };

type CarouselAutoplayProps =
  | { autoplay: true; /** Milliseconds on each slide. */ interval?: number }
  | { autoplay?: boolean; interval?: never };

export type CarouselProps = Omit<ComponentProps<'section'>, 'style' | 'aria-label'> &
  CarouselEffectProps &
  CarouselAutoplayProps & {
    /** The name of the carousel for screen readers. */
    'aria-label': string;
    /** Milliseconds of one change between slides. */
    duration?: number;
  };

export type CarouselSlideProps = Omit<ComponentProps<'div'>, 'style'>;

interface SlideState {
  position: number;
  total: number;
  /** Places from the current slide. Negative is before it. */
  offset: number;
  inView: boolean;
}

const SlideContext = createContext<SlideState>({ position: 0, total: 1, offset: 0, inView: true });

const SWIPE = 40;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function CarouselRoot({
  effect = 'slide',
  perView = 1,
  gap = '400',
  autoplay = false,
  interval = 5000,
  duration = 300,
  className,
  children,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: CarouselProps) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const scrolls = effect === 'slide' || effect === 'peek';

  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // The server renders the `base` count. The effect below reads the count at the current breakpoint.
  const [inRow, setInRow] = useState<number>(typeof perView === 'object' ? perView.base : perView);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [restart, setRestart] = useState(0);

  const shown = effect === 'slide' ? inRow : 1;
  const pages = Math.max(total - shown + 1, 1);
  const current = Math.min(index, pages - 1);
  const paged = pages > 1;
  const running = autoplay && paged && playing;

  const go = (to: number) => {
    const page = autoplay ? (to + pages) % pages : Math.min(Math.max(to, 0), pages - 1);
    const row = track.current;
    if (!scrolls) return setIndex(page);
    const slide = row?.children[page] as HTMLElement | undefined;
    const first = row?.children[0] as HTMLElement | undefined;
    // The IntersectionObserver sets the index from the scroll position.
    if (row && slide && first) {
      row.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  };
  const press = (to: number) => {
    setRestart((n) => n + 1);
    go(to);
  };

  useEffect(() => {
    if (reducedMotion()) setPlaying(false);
  }, []);

  useEffect(() => {
    const read = () => {
      const n = Number(track.current && getComputedStyle(track.current).getPropertyValue('--_per-view'));
      if (n) setInRow(n);
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [perView]);

  useEffect(() => {
    const row = track.current;
    if (!scrolls || !row || typeof IntersectionObserver === 'undefined') return;
    const all = Array.from(row.children);
    const visible = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.intersectionRatio >= 0.6) visible.add(all.indexOf(e.target));
          else visible.delete(all.indexOf(e.target));
        }
        if (visible.size) setIndex(Math.min(...visible));
      },
      { root: row, threshold: 0.6 },
    );
    all.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [scrolls, total]);

  useEffect(() => {
    if (!running || hover || focus) return;
    const timer = setInterval(() => go(current + 1), interval);
    return () => clearInterval(timer);
  }, [running, hover, focus, current, pages, interval, restart, scrolls]);

  // `stack` and `fade` have no scroll container, so the component reads the swipe.
  const swiped = useRef(false);
  const swipeStart = (down: PointerEvent) => {
    swiped.current = false;
    if (down.button !== 0) return;
    const rtl = getComputedStyle(down.currentTarget).direction === 'rtl';
    const end = new AbortController();
    window.addEventListener(
      'pointerup',
      (up) => {
        end.abort();
        const move = (up.clientX - down.clientX) * (rtl ? -1 : 1);
        if (Math.abs(move) <= SWIPE) return;
        swiped.current = true;
        press(current - Math.sign(move));
      },
      { signal: end.signal },
    );
    window.addEventListener('pointercancel', () => end.abort(), { signal: end.signal });
  };

  const style = {
    '--_duration': `calc(var(--hds-sem-motion-container-duration) * ${duration / 300})`,
    ...responsive('per-view', perView),
    ...responsive('gap', gap, spaceValue),
  } as CSSProperties;

  return (
    <section
      aria-roledescription="carousel"
      {...props}
      className={className ? `hds-carousel ${className}` : 'hds-carousel'}
      data-effect={effect}
      style={style}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHover(true);
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        setHover(false);
        onPointerLeave?.(e);
      }}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) setFocus(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
        onBlur?.(e);
      }}
    >
      <div
        ref={track}
        className="hds-carousel__track"
        aria-live={running ? 'off' : 'polite'}
        tabIndex={scrolls && paged ? 0 : undefined}
        onPointerDown={scrolls ? undefined : swipeStart}
        onDragStart={scrolls ? undefined : (e) => e.preventDefault()}
        onClickCapture={(e) => {
          // A swipe that starts on a link must not follow it.
          if (swiped.current) {
            e.preventDefault();
            e.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        {slides.map((slide, i) => (
          <SlideContext.Provider
            key={(slide as { key?: string }).key ?? i}
            value={{ position: i + 1, total, offset: i - current, inView: i >= current && i < current + shown }}
          >
            {slide}
          </SlideContext.Provider>
        ))}
      </div>
      {paged && (
        <div className="hds-carousel__controls">
          <Button
            variant="secondary"
            data-density="compact"
            aria-label="Previous slide"
            disabled={!autoplay && current === 0}
            onClick={() => press(current - 1)}
          >
            <Icon>chevron_left</Icon>
          </Button>
          <div className="hds-carousel__dots">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className="hds-carousel__dot"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current || undefined}
                onClick={() => press(i)}
              />
            ))}
          </div>
          {autoplay && (
            <Button
              variant="secondary"
              data-density="compact"
              aria-label={playing ? 'Pause autoplay' : 'Start autoplay'}
              onClick={() => setPlaying(!playing)}
            >
              <Icon>{playing ? 'pause' : 'play_arrow'}</Icon>
            </Button>
          )}
          <Button
            variant="secondary"
            data-density="compact"
            aria-label="Next slide"
            disabled={!autoplay && current === pages - 1}
            onClick={() => press(current + 1)}
          >
            <Icon>chevron_right</Icon>
          </Button>
        </div>
      )}
    </section>
  );
}

function CarouselSlide({ className, ...props }: CarouselSlideProps) {
  const { position, total, offset, inView } = useContext(SlideContext);
  const depth = Math.abs(offset);
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${position} of ${total}`}
      {...props}
      className={className ? `hds-carousel__slide ${className}` : 'hds-carousel__slide'}
      data-current={offset === 0 || undefined}
      data-depth={Math.min(depth, 3)}
      inert={!inView}
      aria-hidden={!inView || undefined}
      style={{ '--_offset': offset, '--_depth': depth } as CSSProperties}
    />
  );
}

/** Content category. A set of slides, one view at a time. Each slide is a `Carousel.Slide`. */
export const Carousel = Object.assign(CarouselRoot, { Slide: CarouselSlide });
