// Base UI: @base-ui/react 1.8.0 (select). Spec: docs/component-specs/select/spec.md
import { Select as BaseSelect } from '@base-ui/react/select';
import { Children, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { CheckIcon, ChevronDownIcon } from './icons.tsx';
import { sideGap } from './part.ts';
import './base.css';
import './action.css';
import './control.css';
import './surface.css';
import './Select.css';

export interface OptionProps {
  /** Value of the option, unique inside its `Select`. */
  value: string;
  disabled?: boolean;
  /** Content of the option. The closed field shows the same content. */
  children: ReactNode;
}

/** One choice in `Select`. Renders nothing by itself: `Select` reads its props, so it must be a direct child. */
export function Option(_: OptionProps): null {
  return null;
}

export interface OptionGroupProps {
  /** Heading of the group. */
  label: ReactNode;
  children: ReactNode;
}

/** A heading over a group of `Option` elements. Renders nothing by itself: `Select` reads its props. */
export function OptionGroup(_: OptionGroupProps): null {
  return null;
}

export interface SelectProps
  extends Omit<ComponentProps<typeof BaseSelect.Trigger>, 'className' | 'style' | 'render' | 'children' | 'disabled' | 'nativeButton'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Text in the closed field when nothing is picked. */
  placeholder?: ReactNode;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  /** `Option` and `OptionGroup` elements. */
  children: ReactNode;
}

const isOption = (el: ReactElement<any>) => typeof el.props?.value === 'string';

function readOptions(children: ReactNode, where: string): ReactElement<any>[] {
  // `toArray` drops false and null. No `type === Option` check: it fails across a server component boundary.
  return (Children.toArray(children) as ReactElement<any>[]).map((child) => {
    if (!child.props) throw new Error(`Each direct child of ${where} must be an Option or an OptionGroup.`);
    return child;
  });
}

function renderOption(el: ReactElement<OptionProps>) {
  const { value, disabled, children } = el.props;
  return (
    <BaseSelect.Item key={value} className="hds-action hds-item hds-select__option" data-variant="tertiary" value={value} disabled={disabled}>
      <BaseSelect.ItemText className="hds-select__text">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="hds-item__indicator">
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

/** A closed field that opens a menu of options. Field: control look. Menu: floating Surface. Options: Action tertiary. */
export function Select({ value, defaultValue, onValueChange, placeholder, name, required, disabled, children, ...trigger }: SelectProps) {
  const entries = readOptions(children, 'Select');
  const flat = entries.flatMap((el) => (isOption(el) ? [el] : readOptions(el.props.children, 'OptionGroup')));
  // `items` lets the closed field show the content of the picked option.
  const items = flat.map((el) => ({ value: el.props.value as string, label: el.props.children as ReactNode }));
  return (
    <BaseSelect.Root
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange && ((next: string | null) => next !== null && onValueChange(next))}
      name={name}
      required={required}
      disabled={disabled}
    >
      <BaseSelect.Trigger {...trigger} className="hds-control hds-select__trigger">
        <BaseSelect.Value className="hds-select__value" placeholder={placeholder} />
        <BaseSelect.Icon className="hds-select__icon">
          <ChevronDownIcon />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner className="hds-positioner" alignItemWithTrigger={false} sideOffset={sideGap}>
          <BaseSelect.Popup className="hds-surface hds-popup hds-list hds-select__popup" data-elevation="floating">
            <BaseSelect.List className="hds-list__items">
              {entries.map((el, i) =>
                isOption(el) ? (
                  renderOption(el)
                ) : (
                  <BaseSelect.Group key={i} className="hds-select__group">
                    <BaseSelect.GroupLabel className="hds-list__label hds-select__heading">{el.props.label}</BaseSelect.GroupLabel>
                    {readOptions(el.props.children, 'OptionGroup').map(renderOption)}
                  </BaseSelect.Group>
                ),
              )}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
