"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Form,
  InputField,
  SelectField,
  SwitchField,
} from "@/components/ui/form-fields";
import { Button } from "@/components/ui/button";

// ─── Types & schema ───────────────────────────────────────────────────────────

import { type MultiSelectOption } from "@/components/ui/multi-select";

export type UserFormValues = {
  name:    string;
  age:     number;
  isAdmin: boolean;
  country: MultiSelectOption | null;
};

const userSchema = z.object({
  name:    z.string().min(1, "Name is required").max(255, "Max 255 characters"),
  age:     z.coerce.number({ error: "Age is required" })
             .int("Age must be a whole number")
             .positive("Age must be greater than 0"),
  isAdmin: z.boolean().default(false),
  country: z.any().refine((v) => v != null, "Please select a country"),
});

// ─── Options ──────────────────────────────────────────────────────────────────

const COUNTRY_OPTIONS = [
  { value: "vn", label: "Vietnam" },
  { value: "us", label: "United States" },
  { value: "gb", label: "United Kingdom" },
  { value: "jp", label: "Japan" },
  { value: "kr", label: "South Korea" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "sg", label: "Singapore" },
  { value: "au", label: "Australia" },
  { value: "ca", label: "Canada" },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface UserFormProps {
  defaultValues?: Partial<UserFormValues>;
  onSubmit: (values: UserFormValues) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

export function UserForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = "Save",
}: UserFormProps) {
  const form = useForm<UserFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(userSchema) as any,
    defaultValues: {
      name:    "",
      age:     undefined,
      isAdmin: false,
      country: null as MultiSelectOption | null,
      ...defaultValues,
    },
  });

  return (
    <Form form={form} onSubmit={onSubmit}>
      <InputField<UserFormValues>
        name="name"
        label="Name"
        placeholder="Full name"
        description="Max 255 characters."
        required
      />

      <InputField<UserFormValues>
        name="age"
        label="Age"
        type="number"
        placeholder="e.g. 25"
        required
      />

      <SelectField<UserFormValues>
        name="country"
        label="Country"
        options={COUNTRY_OPTIONS}
        placeholder="Select a country…"
        required
      />

      <SwitchField<UserFormValues>
        name="isAdmin"
        label="Administrator"
        description="Grant this user admin privileges."
      />

      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </Form>
  );
}
