// Base UI: @base-ui/react 1.8.0 (field, fieldset, form).
// Specs: docs/component-specs/field/spec.md, fieldset/spec.md, form/spec.md
import { Field as BaseField } from '@base-ui/react/field';
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset';
import { Form as BaseForm } from '@base-ui/react/form';
import type { ComponentProps, ReactNode } from 'react';
import './base.css';
import './control.css';
import './Field.css';

export interface FieldProps {
  /** Text above the input. Omit it for a Checkbox, Switch, or Radio: they take their label as `children`. */
  label?: ReactNode;
  /** Help text below the input. */
  description?: ReactNode;
  /** The message when the field is not valid. Without it, the `validate` message or the browser message shows. */
  error?: ReactNode;
  /** Marks the field not valid from outside, for example from a server result. */
  invalid?: boolean;
  /** Checks the value. Return a message for each cause, or `null`. */
  validate?: BaseField.Root.Props['validate'];
  /** The one input. Its `name` is the field name for Form values and errors. */
  children?: ReactNode;
  className?: string;
}

/** One form value: label, input, description, error. The input reads the field context. */
export function Field({ label, description, error, invalid, validate, children, className }: FieldProps) {
  return (
    <BaseField.Root invalid={invalid} validate={validate} className={className ? `hds-field ${className}` : 'hds-field'}>
      {label != null && <BaseField.Label className="hds-field__label">{label}</BaseField.Label>}
      {children}
      {description != null && <BaseField.Description className="hds-field__description">{description}</BaseField.Description>}
      <BaseField.Error className="hds-field__error">{error}</BaseField.Error>
    </BaseField.Root>
  );
}

export interface FieldsetProps {
  /** The group heading. Screen readers read it before each input in the group. */
  legend: ReactNode;
  /** Disables every input in the group. */
  disabled?: boolean;
  /** The Fields in the group. */
  children?: ReactNode;
  className?: string;
}

/** A heading (legend) over a group of Fields that belong together. */
export function Fieldset({ legend, disabled, children, className }: FieldsetProps) {
  return (
    <BaseFieldset.Root disabled={disabled} className={className ? `hds-fieldset ${className}` : 'hds-fieldset'}>
      <BaseFieldset.Legend className="hds-fieldset__legend">{legend}</BaseFieldset.Legend>
      {children}
    </BaseFieldset.Root>
  );
}

// ponytail: native `onSubmit` and `action` stay in the types (form attributes); the docs show only `onFormSubmit`.
export interface FormProps extends Omit<ComponentProps<typeof BaseForm>, 'render' | 'style' | 'className' | 'actionsRef'> {
  className?: string;
}

/** Checks its Fields and gives their values to `onFormSubmit`, keyed by input `name`. */
export function Form({ className, ...props }: FormProps) {
  return <BaseForm {...props} className={className ? `hds-form ${className}` : 'hds-form'} />;
}
