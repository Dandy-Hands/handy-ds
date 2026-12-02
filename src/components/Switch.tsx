// Base UI: @base-ui/react 1.8.0 (switch). Spec: docs/component-specs/switch/spec.md
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import './base.css';
import './Icon.css';
import './choice.css';
import './Switch.css';


export interface SwitchProps
  extends Omit<
    ComponentProps<typeof BaseSwitch.Root>,
    'className' | 'style' | 'children' | 'uncheckedValue' | 'inputRef' | 'nativeButton'
  > {
  /** The label text beside the control. The control draws its own <label> around both. */
  children?: ReactNode;
}

/** Field category, `checked` state. One Material Symbols icon per state. `children` is the label. */
export function Switch({ children, ...props }: SwitchProps) {
  const box = (
    <BaseSwitch.Root {...props} className="hds-switch">
      <Icon className="hds-switch__off">toggle_off</Icon>
      <Icon fill className="hds-switch__on">toggle_on</Icon>
    </BaseSwitch.Root>
  );
  return children == null ? box : <label className="hds-choice">{box}{children}</label>;
}
