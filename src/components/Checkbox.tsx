// Base UI: @base-ui/react 1.8.0 (checkbox, checkbox-group). Spec: docs/component-specs/checkbox/spec.md
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group';
import type { ComponentProps, ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import './base.css';
import './Icon.css';
import './choice.css';
import './Checkbox.css';

export type CheckboxGroupOrientation = 'horizontal' | 'vertical';

export interface CheckboxProps
  extends Omit<
    ComponentProps<typeof BaseCheckbox.Root>,
    'className' | 'style' | 'children' | 'parent' | 'uncheckedValue' | 'inputRef' | 'nativeButton'
  > {
  /** The label text beside the control. The control draws its own <label> around both. */
  children?: ReactNode;
}

export interface CheckboxGroupProps extends Omit<ComponentProps<typeof BaseCheckboxGroup>, 'className' | 'style' | 'allValues'> {
  orientation?: CheckboxGroupOrientation;
}

/** Field category, `checked` state. One Material Symbols icon per state. `children` is the label. */
function CheckboxBox({ children, ...props }: CheckboxProps) {
  const box = (
    <BaseCheckbox.Root {...props} className="hds-checkbox">
      <Icon className="hds-checkbox__blank">check_box_outline_blank</Icon>
      <Icon fill className="hds-checkbox__checked">check_box</Icon>
      <Icon fill className="hds-checkbox__mixed">indeterminate_check_box</Icon>
    </BaseCheckbox.Root>
  );
  return children == null ? box : <label className="hds-choice">{box}{children}</label>;
}

function CheckboxGroup({ orientation = 'vertical', ...props }: CheckboxGroupProps) {
  return <BaseCheckboxGroup data-orientation={orientation} {...props} className="hds-checkbox-group" />;
}

export const Checkbox = Object.assign(CheckboxBox, { Group: CheckboxGroup });
