// Base UI: @base-ui/react 1.8.0 (tabs). Spec: docs/component-specs/tabs/spec.md
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { Children, useState, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import './base.css';
import './action.css';
import './Tabs.css';

export interface TabProps {
  value: string;
  /** Content of the tab button. */
  label: ReactNode;
  disabled?: boolean;
  /** Content of the panel. */
  children?: ReactNode;
}

/** One view in `Tabs`. Renders nothing by itself: `Tabs` reads its props, so it must be a direct child. */
export function Tab(_: TabProps): null {
  return null;
}

export interface TabsProps
  extends Omit<ComponentProps<typeof BaseTabs.Root>, 'className' | 'style' | 'render' | 'value' | 'defaultValue' | 'onValueChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

/** A row of tab buttons with the content of the open tab. */
export function Tabs({ value, defaultValue, onValueChange, children, 'aria-label': label, 'aria-labelledby': labelledBy, ...props }: TabsProps) {
  // `toArray` drops false and null. No `type === Tab` check: it fails across a server component boundary.
  const tabs = (Children.toArray(children) as ReactElement<TabProps>[]).map((child) => {
    if (typeof child.props?.value !== 'string') throw new Error('Each direct child of Tabs must be a Tab.');
    return child.props;
  });
  // Our own state, so server HTML has an open tab and tabs that load later still open one.
  const [chosen, setChosen] = useState(defaultValue);
  const enabled = tabs.filter((tab) => !tab.disabled);
  const open = value ?? (enabled.find((tab) => tab.value === chosen) ?? enabled[0])?.value ?? null;

  return (
    <BaseTabs.Root
      {...props}
      className="hds-tabs"
      value={open}
      onValueChange={(next: string) => {
        setChosen(next);
        onValueChange?.(next);
      }}
    >
      <BaseTabs.List className="hds-tabs__list" aria-label={label} aria-labelledby={labelledBy}>
        {tabs.map((tab) => (
          <BaseTabs.Tab key={tab.value} className="hds-action hds-tabs__tab" data-variant="tertiary" value={tab.value} disabled={tab.disabled}>
            {tab.label}
          </BaseTabs.Tab>
        ))}
        <BaseTabs.Indicator className="hds-tabs__indicator" renderBeforeHydration />
      </BaseTabs.List>
      {tabs.map((tab) => (
        <BaseTabs.Panel key={tab.value} className="hds-tabs__panel" value={tab.value} keepMounted>
          {tab.children}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}
