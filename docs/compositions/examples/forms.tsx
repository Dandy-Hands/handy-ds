import { useState } from 'react';
import { Button, Checkbox, Field, Fieldset, Form, Inline, Stack, TextInput } from 'handy-ds';

export default function FormsExample() {
  const [saving, setSaving] = useState(false);

  return (
    <Form onFormSubmit={() => setSaving(true)}>
      <Stack gap="400">
        <Field label="Report name" error="Enter a name.">
          <TextInput name="name" required />
        </Field>
        <Fieldset legend="Delivery">
          <Checkbox name="email">Send by email</Checkbox>
        </Fieldset>
        <Inline gap="200" justify="end">
          <Button variant="secondary">Cancel</Button>
          <Button type="submit" loading={saving}>Save report</Button>
        </Inline>
      </Stack>
    </Form>
  );
}
