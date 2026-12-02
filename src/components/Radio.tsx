// Base UI: @base-ui/react 1.8.0 (radio, radio-group). Spec: docs/component-specs/radio/spec.md
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import './base.css';
import './Icon.css';
import './choice.css';
import './Radio.css';

export type RadioGroupOrientation = 'horizontal' | 'vertical';

export interface RadioProps
  extends Omit<ComponentProps<typeof BaseRadio.Root>, 'className' | 'style' | 'children' | 'inputRef' | 'nativeButton'> {
  /** The label text beside the control. The control draws its own <label> around both. */
  children?: ReactNode;
}

export interface RadioGroupProps extends Omit<ComponentProps<typeof BaseRadioGroup>, 'className' | 'style' | 'inputRef'> {
  orientation?: RadioGroupOrientation;
}

/** Field category, `checked` state. One Material Symbols icon per state. Always inside a Radio.Group. `children` is the label. */
function RadioItem({ children, ...props }: RadioProps) {
  const box = (
    <BaseRadio.Root {...props} className="hds-radio">
      <Icon className="hds-radio__unchecked">radio_button_unchecked</Icon>
      <Icon className="hds-radio__checked">radio_button_checked</Icon>
    </BaseRadio.Root>
  );
  return children == null ? box : <label className="hds-choice">{box}{children}</label>;
}

function RadioGroup({ orientation = 'vertical', ...props }: RadioGroupProps) {
  return <BaseRadioGroup data-orientation={orientation} {...props} className="hds-radio-group" />;
}

export const Radio = Object.assign(RadioItem, { Group: RadioGroup });
