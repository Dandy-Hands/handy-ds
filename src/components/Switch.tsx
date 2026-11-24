// Base UI: @base-ui/react 1.8.0 (switch). Spec: docs/component-specs/switch/spec.md
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import type { ComponentProps } from 'react';
import { Icon } from './Icon.tsx';
import './base.css';
import './Icon.css';
import './Switch.css';


export interface SwitchProps
  extends Omit<
    ComponentProps<typeof BaseSwitch.Root>,
    'className' | 'style' | 'children' | 'uncheckedValue' | 'inputRef' | 'nativeButton'
  > {
}

/** Field category, `checked` state. One Material Symbols icon per state. Label it with Field.Label or a wrapping <label>. */
export function Switch(props: SwitchProps) {
  return (
    <BaseSwitch.Root {...props} className="hds-switch">
      <Icon className="hds-switch__off">toggle_off</Icon>
      <Icon fill className="hds-switch__on">toggle_on</Icon>
    </BaseSwitch.Root>
  );
}
