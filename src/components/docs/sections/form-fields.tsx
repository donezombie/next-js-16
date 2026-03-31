"use client";

import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { type AsyncSelectOption } from "@/components/ui/async-select";
import { type MultiSelectOption } from "@/components/ui/multi-select";
import {
  Form,
  InputField,
  RadioField,
  CheckboxField,
  SwitchField,
  SelectField,
  AsyncSelectField,
  DateField,
} from "@/components/ui/form-fields";
import { ComponentDoc } from "../component-doc";

// ─── Preview components ───────────────────────────────────────────────────────

function FormPreview() {
  const form = useForm({ defaultValues: { username: "" } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <InputField name="username" label="Username" placeholder="Enter username…" required />
      <Button type="submit" size="sm">Submit</Button>
    </Form>
  );
}

function InputFieldPreview() {
  const form = useForm({
    resolver: zodResolver(z.object({ email: z.string().email("Invalid email") })),
    defaultValues: { email: "" },
  });
  return (
    <Form form={form} onSubmit={() => {}}>
      <InputField
        name="email"
        label="Email"
        placeholder="user@example.com"
        required
        description="We'll never share your email."
      />
      <Button type="submit" size="sm" variant="outline">Validate</Button>
    </Form>
  );
}

function RadioFieldPreview() {
  const form = useForm({ defaultValues: { level: "" } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <RadioField
        name="level"
        label="Experience level"
        options={["junior", "mid", "senior"]}
        required
      />
    </Form>
  );
}

function CheckboxFieldPreview() {
  const form = useForm({ defaultValues: { agree: false } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <CheckboxField
        name="agree"
        label="I agree to the terms and conditions"
        required
      />
    </Form>
  );
}

function SwitchFieldPreview() {
  const form = useForm({ defaultValues: { notifications: false } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <SwitchField
        name="notifications"
        label="Email notifications"
        description="Receive updates about your account."
      />
    </Form>
  );
}

function SelectFieldPreview() {
  const options: MultiSelectOption[] = [
    { value: "nextjs", label: "Next.js" },
    { value: "remix",  label: "Remix" },
    { value: "astro",  label: "Astro" },
    { value: "nuxt",   label: "Nuxt" },
  ];
  const form = useForm({ defaultValues: { framework: null, frameworks: [] } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <SelectField name="framework" label="Framework (single)" options={options} placeholder="Pick one…" />
      <SelectField name="frameworks" label="Frameworks (multiple)" options={options} multiple placeholder="Pick many…" />
    </Form>
  );
}

function AsyncSelectFieldPreview() {
  const ALL: AsyncSelectOption[] = [
    { value: "react",   label: "React" },
    { value: "vue",     label: "Vue" },
    { value: "angular", label: "Angular" },
    { value: "svelte",  label: "Svelte" },
    { value: "solidjs", label: "SolidJS" },
  ];
  const loadOptions = useCallback(
    (search: string): Promise<AsyncSelectOption[]> =>
      new Promise((res) =>
        setTimeout(() => {
          const q = search.toLowerCase();
          res(q ? ALL.filter((o) => o.label.toLowerCase().includes(q)) : ALL);
        }, 300)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const form = useForm({ defaultValues: { skill: null, skills: [] } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <AsyncSelectField name="skill" label="Skill (single)" loadOptions={loadOptions} placeholder="Search…" debounce={300} />
      <AsyncSelectField name="skills" label="Skills (multiple)" loadOptions={loadOptions} multiple placeholder="Search…" debounce={300} />
    </Form>
  );
}

function DateFieldPreview() {
  const form = useForm({ defaultValues: { startDate: undefined } });
  return (
    <Form form={form} onSubmit={() => {}}>
      <DateField name="startDate" label="Start Date" placeholder="Pick a date…" required />
    </Form>
  );
}

// ─── Code strings ─────────────────────────────────────────────────────────────

const FORM_CODE = `const schema = z.object({ username: z.string().min(2) });

const form = useForm<z.infer<typeof schema>>({
  resolver: zodResolver(schema),
  defaultValues: { username: "" },
});

<Form form={form} onSubmit={(data) => console.log(data)}>
  <InputField name="username" label="Username" required />
  <Button type="submit">Submit</Button>
</Form>`;

const INPUT_FIELD_CODE = `<InputField
  name="email"
  label="Email"
  placeholder="user@example.com"
  type="email"
  required
  description="We'll never share your email."
/>

// Password input
<InputField name="password" label="Password" type="password" required />

// Disabled
<InputField name="id" label="ID" disabled />`;

const RADIO_FIELD_CODE = `// String array shorthand
<RadioField
  name="level"
  label="Experience level"
  options={["junior", "mid", "senior"]}
  required
/>

// Object array with disabled support
<RadioField
  name="plan"
  label="Plan"
  options={[
    { value: "free",       label: "Free" },
    { value: "pro",        label: "Pro" },
    { value: "enterprise", label: "Enterprise", disabled: true },
  ]}
/>`;

const CHECKBOX_FIELD_CODE = `<CheckboxField
  name="agree"
  label="I agree to the terms and conditions"
  required
/>

// With description
<CheckboxField
  name="marketing"
  label="Marketing emails"
  description="Receive product updates and promotions."
/>`;

const SWITCH_FIELD_CODE = `<SwitchField
  name="notifications"
  label="Email notifications"
  description="Receive updates about your account."
/>

// Required
<SwitchField name="active" label="Account active" required />`;

const SELECT_FIELD_CODE = `const options = [
  { value: "nextjs", label: "Next.js" },
  { value: "remix",  label: "Remix" },
  { value: "astro",  label: "Astro" },
];

// Single selection
<SelectField
  name="framework"
  label="Framework"
  options={options}
  placeholder="Pick one…"
  required
/>

// Multi selection
<SelectField
  name="frameworks"
  label="Frameworks"
  options={options}
  multiple
  placeholder="Pick many…"
/>`;

const ASYNC_SELECT_FIELD_CODE = `const loadSkills = useCallback(
  (search: string): Promise<AsyncSelectOption[]> =>
    fetch(\`/api/skills?q=\${search}\`).then((r) => r.json()),
  []
);

// Single
<AsyncSelectField
  name="skill"
  label="Skill"
  loadOptions={loadSkills}
  placeholder="Search skills…"
  debounce={300}
  required
/>

// Multiple
<AsyncSelectField
  name="skills"
  label="Skills"
  loadOptions={loadSkills}
  multiple
  placeholder="Search skills…"
  debounce={300}
/>`;

const DATE_FIELD_CODE = `<DateField
  name="startDate"
  label="Start Date"
  placeholder="Pick a date…"
  required
/>`;

// ─── Shared prop definitions ──────────────────────────────────────────────────

const SHARED_FIELD_PROPS = [
  { name: "name",        type: "Path<T>",  required: true,  description: "Field name matching the form schema key" },
  { name: "label",       type: "string",   required: false, description: "Label text shown above the field" },
  { name: "description", type: "string",   required: false, description: "Helper text shown below the field" },
  { name: "required",    type: "boolean",  required: false, defaultValue: "false", description: "Shows required asterisk; integrate with Zod schema for validation" },
  { name: "disabled",    type: "boolean",  required: false, defaultValue: "false", description: "Disables the field" },
];

// ─── Section component ────────────────────────────────────────────────────────

export function FormFieldsDocs() {
  return (
    <>
      <ComponentDoc
        id="form"
        name="Form"
        description="Wrapper that provides FormProvider context and calls handleSubmit. All field components must be rendered inside a Form."
        props={[
          { name: "form",      type: "UseFormReturn<T>",                  required: true,  description: "Form instance from useForm()" },
          { name: "onSubmit",  type: "(data: T) => void | Promise<void>", required: true,  description: "Called with validated data on submit" },
          { name: "children",  type: "ReactNode",                         required: true,  description: "Field components and submit button" },
          { name: "className", type: "string",                            required: false, description: "Extra classes on the <form> element" },
        ]}
        preview={<FormPreview />}
        code={FORM_CODE}
      />

      <ComponentDoc
        id="input-field"
        name="InputField"
        description="Text input auto-wired to react-hook-form via useFormContext. Supports all native input types."
        props={[
          ...SHARED_FIELD_PROPS,
          { name: "placeholder",  type: "string",                required: false, description: "Placeholder text" },
          { name: "type",         type: "HTMLInputTypeAttribute", required: false, defaultValue: '"text"', description: "Native input type (text, email, password, number, etc.)" },
          { name: "autoComplete", type: "string",                required: false, description: "Browser autocomplete hint" },
        ]}
        preview={<InputFieldPreview />}
        code={INPUT_FIELD_CODE}
      />

      <ComponentDoc
        id="radio-field"
        name="RadioField"
        description="Mutually exclusive radio group. Accepts a plain string array or object array with optional disabled per item."
        props={[
          ...SHARED_FIELD_PROPS,
          { name: "options", type: 'string[] | { value: string; label: string; disabled?: boolean }[]', required: true, description: "Options to render as radio buttons" },
        ]}
        preview={<RadioFieldPreview />}
        code={RADIO_FIELD_CODE}
      />

      <ComponentDoc
        id="checkbox-field"
        name="CheckboxField"
        description="Single checkbox that stores a boolean value. Ideal for agreement or opt-in fields."
        props={SHARED_FIELD_PROPS}
        preview={<CheckboxFieldPreview />}
        code={CHECKBOX_FIELD_CODE}
      />

      <ComponentDoc
        id="switch-field"
        name="SwitchField"
        description="Toggle switch for binary settings. Renders label and description in a card-style row."
        props={SHARED_FIELD_PROPS}
        preview={<SwitchFieldPreview />}
        code={SWITCH_FIELD_CODE}
      />

      <ComponentDoc
        id="select-field"
        name="SelectField"
        description="Dropdown selection backed by MultiSelect. Pass multiple={true} for multi-value selection with badge chips."
        props={[
          ...SHARED_FIELD_PROPS,
          { name: "options",     type: 'string[] | { value: string; label: string }[]', required: true, description: "Static list of options" },
          { name: "multiple",    type: "boolean", required: false, defaultValue: "false", description: "Enables multi-value selection" },
          { name: "placeholder", type: "string",  required: false, description: "Shown when no value selected" },
        ]}
        preview={<SelectFieldPreview />}
        code={SELECT_FIELD_CODE}
      />

      <ComponentDoc
        id="async-select-field"
        name="AsyncSelectField"
        description="Select with async option loading. loadOptions is called with the current search string and must return a Promise. Debounce controls the call delay."
        props={[
          ...SHARED_FIELD_PROPS,
          { name: "loadOptions",       type: "(search: string) => Promise<AsyncSelectOption[]>", required: true,  description: "Returns options based on search input" },
          { name: "multiple",          type: "boolean", required: false, defaultValue: "false", description: "Enables multi-value selection" },
          { name: "placeholder",       type: "string",  required: false, description: "Shown when no value selected" },
          { name: "searchPlaceholder", type: "string",  required: false, description: "Placeholder inside the search input" },
          { name: "debounce",          type: "number",  required: false, defaultValue: "300",   description: "Milliseconds to debounce loadOptions calls" },
        ]}
        preview={<AsyncSelectFieldPreview />}
        code={ASYNC_SELECT_FIELD_CODE}
      />

      <ComponentDoc
        id="date-field"
        name="DateField"
        description="Calendar popover date picker. Stores a Date object in the form state."
        props={[
          ...SHARED_FIELD_PROPS,
          { name: "placeholder", type: "string", required: false, defaultValue: '"Pick a date…"', description: "Text on the trigger button when no date selected" },
        ]}
        preview={<DateFieldPreview />}
        code={DATE_FIELD_CODE}
      />
    </>
  );
}
