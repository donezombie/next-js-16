"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { type AsyncSelectOption } from "@/components/ui/async-select";
import { type MultiSelectOption } from "@/components/ui/multi-select";
import { Button } from "@/components/ui/button";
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

// ─── Types & schema ───────────────────────────────────────────────────────────

type DemoValues = {
  username:  string;
  level:     string;
  country:   MultiSelectOption | null;
  countries: MultiSelectOption[];
  skill:     AsyncSelectOption | null;
  skills:    AsyncSelectOption[];
  startDate: Date | undefined;
  notify:    boolean;
  agree:     boolean;
};

const demoSchema = z.object({
  username:  z.string().min(2, "At least 2 characters"),
  level:     z.string().min(1, "Pick a level"),
  country:   z.any().refine((v) => v != null, "Select a country"),
  countries: z.array(z.any()).min(1, "Select at least one"),
  skill:     z.any().refine((v) => v != null, "Select a skill"),
  skills:    z.array(z.any()).min(1, "Select at least one"),
  startDate: z.any().refine((v) => v instanceof Date, "Pick a start date"),
  notify:    z.boolean().default(false),
  agree:     z.boolean().refine((v) => v === true, "You must agree"),
});

// ─── Static options ───────────────────────────────────────────────────────────

const COUNTRY_OPTIONS: MultiSelectOption[] = [
  { value: "vn", label: "Vietnam" },
  { value: "us", label: "United States" },
  { value: "gb", label: "United Kingdom" },
  { value: "jp", label: "Japan" },
  { value: "kr", label: "South Korea" },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface FormDemoProps {
  loadCountries: (search: string) => Promise<AsyncSelectOption[]>;
  loadSkills:    (search: string) => Promise<AsyncSelectOption[]>;
}

export function FormDemo({ loadCountries: _loadCountries, loadSkills }: FormDemoProps) {
  const [submitted, setSubmitted] = useState<DemoValues | null>(null);

  const form = useForm<DemoValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(demoSchema) as any,
    defaultValues: {
      username:  "",
      level:     "",
      country:   null,
      countries: [],
      skill:     null,
      skills:    [],
      startDate: undefined,
      notify:    false,
      agree:     false,
    },
  });

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Smart Form</h2>
        <p className="text-slate-500 mt-1 text-sm">
          All fields connect to{" "}
          <code className="rounded bg-slate-100 px-1 text-xs">react-hook-form</code>{" "}
          automatically — no manual{" "}
          <code className="rounded bg-slate-100 px-1 text-xs">control</code> or{" "}
          <code className="rounded bg-slate-100 px-1 text-xs">render</code> props needed.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <Form form={form} onSubmit={setSubmitted} className="space-y-4">
            <InputField<DemoValues>
              name="username"
              label="Username"
              placeholder="e.g. john_doe"
              description="At least 2 characters."
            />

            <RadioField<DemoValues>
              name="level"
              label="Level"
              options={["junior", "mid", "senior"]}
            />

            <SelectField<DemoValues>
              name="country"
              label="Country (single)"
              options={COUNTRY_OPTIONS}
              placeholder="Select a country…"
            />

            <SelectField<DemoValues>
              name="countries"
              label="Countries (multiple)"
              options={COUNTRY_OPTIONS}
              multiple
              placeholder="Select countries…"
            />

            <AsyncSelectField<DemoValues>
              name="skill"
              label="Skill (async single)"
              loadOptions={loadSkills}
              placeholder="Search a skill…"
            />

            <AsyncSelectField<DemoValues>
              name="skills"
              label="Skills (async multiple)"
              loadOptions={loadSkills}
              multiple
              placeholder="Search skills…"
            />

            <DateField<DemoValues>
              name="startDate"
              label="Start Date"
              placeholder="Pick a start date…"
            />

            <SwitchField<DemoValues>
              name="notify"
              label="Email notifications"
              description="Receive updates about your account."
            />

            <CheckboxField<DemoValues>
              name="agree"
              label="I agree to the terms and conditions"
            />

            <Button type="submit" className="w-full">
              Submit
            </Button>
          </Form>
        </div>

        <div className="rounded-lg border bg-slate-950 p-6 shadow-sm">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Form output
          </p>
          {submitted ? (
            <pre className="overflow-auto text-xs text-green-400 whitespace-pre-wrap break-all">
              {JSON.stringify(submitted, null, 2)}
            </pre>
          ) : (
            <p className="text-sm text-slate-500">
              Submit the form to see the typed output here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
