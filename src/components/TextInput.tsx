// Spec: docs/component-specs/input/spec.md
import { Input, type InputProps } from './Input.tsx';

export type TextInputProps = Omit<InputProps, 'type'>;

/** Single-line free-text field, themed by `hds/sem/color/field/*`. Always `type="text"`. */
export function TextInput(props: TextInputProps) {
  return <Input {...props} type="text" />;
}
