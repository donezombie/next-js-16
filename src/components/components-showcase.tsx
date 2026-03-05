"use client";

import { useState, useCallback } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AsyncSelect, type AsyncSelectOption } from "@/components/ui/async-select";
import { MultiSelect, type MultiSelectOption } from "@/components/ui/multi-select";
import { FormDemo } from "@/components/forms/form-demo";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}

function PreviewRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{String(value)}</span>
    </div>
  );
}

export function ComponentsShowcase() {
  // --- Input ---
  const [inputValue, setInputValue] = useState("");
  const [disabledInput] = useState("Read-only value");

  // --- Select ---
  const [selectValue, setSelectValue] = useState<MultiSelectOption | null>(null);
  const [multiSelectValue, setMultiSelectValue] = useState<MultiSelectOption[]>([]);

  // --- Radio ---
  const [radioValue, setRadioValue] = useState("option1");

  // --- Checkbox ---
  const [checkA, setCheckA] = useState(false);
  const [checkB, setCheckB] = useState(true);
  const [checkC, setCheckC] = useState(false);

  // --- Switch ---
  const [switchA, setSwitchA] = useState(false);
  const [switchB, setSwitchB] = useState(true);

  // --- Date ---
  const [date, setDate] = useState<Date | undefined>(undefined);

  // --- Async Select (single) ---
  const [asyncSingleValue, setAsyncSingleValue] = useState<AsyncSelectOption | null>(null);

  // --- Async Select (multiple) ---
  const [asyncMultiValue, setAsyncMultiValue] = useState<AsyncSelectOption[]>([]);

  // Simulated async data source — 500 ms delay, server-side filtered
  const ALL_COUNTRIES: AsyncSelectOption[] = [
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
    { value: "br", label: "Brazil" },
    { value: "in", label: "India" },
  ];

  const loadCountries = useCallback(
    (search: string): Promise<AsyncSelectOption[]> =>
      new Promise((resolve) =>
        setTimeout(() => {
          const q = search.toLowerCase();
          resolve(
            q
              ? ALL_COUNTRIES.filter((c) => c.label.toLowerCase().includes(q))
              : ALL_COUNTRIES,
          );
        }, 500),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const ALL_SKILLS: AsyncSelectOption[] = [
    { value: "react", label: "React" },
    { value: "nextjs", label: "Next.js" },
    { value: "typescript", label: "TypeScript" },
    { value: "tailwind", label: "Tailwind CSS" },
    { value: "nodejs", label: "Node.js" },
    { value: "python", label: "Python" },
    { value: "golang", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "docker", label: "Docker" },
    { value: "k8s", label: "Kubernetes" },
  ];

  const loadSkills = useCallback(
    (search: string): Promise<AsyncSelectOption[]> =>
      new Promise((resolve) =>
        setTimeout(() => {
          const q = search.toLowerCase();
          resolve(
            q
              ? ALL_SKILLS.filter((s) => s.label.toLowerCase().includes(q))
              : ALL_SKILLS,
          );
        }, 400),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Components</h1>
        <p className="text-slate-500 mt-1">
          An overview of available UI form components.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* ── Input ── */}
        <SectionCard
          title="Input"
          description="Text input with default, placeholder, and disabled states."
        >
          <div className="space-y-2">
            <Label htmlFor="input-default">Default</Label>
            <Input
              id="input-default"
              placeholder="Type something…"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="input-disabled">Disabled</Label>
            <Input id="input-disabled" value={disabledInput} disabled />
          </div>

          <PreviewRow label="Value" value={inputValue || "—"} />
        </SectionCard>

        {/* ── Select ── */}
        <SectionCard
          title="Select"
          description="Single and multiple dropdown selection with search and badge chips."
        >
          {/* Single */}
          <div className="space-y-2">
            <Label>Single — Framework</Label>
            <MultiSelect
              options={[
                { value: "nextjs", label: "Next.js" },
                { value: "remix", label: "Remix" },
                { value: "astro", label: "Astro" },
                { value: "nuxt", label: "Nuxt" },
                { value: "sveltekit", label: "SvelteKit" },
              ]}
              value={selectValue}
              onChange={setSelectValue}
              placeholder="Select a framework"
            />
          </div>

          {/* Multiple */}
          <div className="space-y-2">
            <Label>Multiple — Frameworks</Label>
            <MultiSelect
              multiple
              options={[
                { value: "nextjs", label: "Next.js" },
                { value: "remix", label: "Remix" },
                { value: "astro", label: "Astro" },
                { value: "nuxt", label: "Nuxt" },
                { value: "sveltekit", label: "SvelteKit" },
              ]}
              value={multiSelectValue}
              onChange={setMultiSelectValue}
              placeholder="Select frameworks…"
            />
          </div>

          {/* Disabled */}
          <div className="space-y-2">
            <Label>Disabled</Label>
            <MultiSelect
              options={[]}
              placeholder="Not available"
              disabled
            />
          </div>

          <PreviewRow label="Single" value={selectValue ? `${selectValue.label} (${selectValue.value})` : "—"} />
          <PreviewRow
            label="Multiple"
            value={multiSelectValue.length ? multiSelectValue.map((o) => o.label).join(", ") : "—"}
          />
        </SectionCard>

        {/* ── Radio ── */}
        <SectionCard
          title="Radio Group"
          description="Single-selection from a set of mutually exclusive options."
        >
          <RadioGroup value={radioValue} onValueChange={setRadioValue}>
            {[
              { id: "option1", label: "Option A" },
              { id: "option2", label: "Option B" },
              { id: "option3", label: "Option C" },
              { id: "option4", label: "Option D (disabled)", disabled: true },
            ].map(({ id, label, disabled }) => (
              <div key={id} className="flex items-center gap-2">
                <RadioGroupItem value={id} id={id} disabled={disabled} />
                <Label
                  htmlFor={id}
                  className={cn(disabled && "text-slate-400 cursor-not-allowed")}
                >
                  {label}
                </Label>
              </div>
            ))}
          </RadioGroup>

          <PreviewRow label="Selected" value={radioValue} />
        </SectionCard>

        {/* ── Checkbox ── */}
        <SectionCard
          title="Checkbox"
          description="Multi-selection toggles with independent states."
        >
          <div className="space-y-3">
            {[
              {
                id: "check-a",
                label: "Accept terms and conditions",
                checked: checkA,
                onChange: setCheckA,
              },
              {
                id: "check-b",
                label: "Subscribe to newsletter",
                checked: checkB,
                onChange: setCheckB,
              },
              {
                id: "check-c",
                label: "Enable analytics",
                checked: checkC,
                onChange: setCheckC,
              },
            ].map(({ id, label, checked, onChange }) => (
              <div key={id} className="flex items-center gap-2">
                <Checkbox
                  id={id}
                  checked={checked}
                  onCheckedChange={(v) => onChange(Boolean(v))}
                />
                <Label htmlFor={id} className="cursor-pointer">
                  {label}
                </Label>
              </div>
            ))}
          </div>

          <PreviewRow
            label="Checked"
            value={[checkA && "A", checkB && "B", checkC && "C"]
              .filter(Boolean)
              .join(", ") || "none"}
          />
        </SectionCard>

        {/* ── Switch ── */}
        <SectionCard
          title="Switch"
          description="Binary toggle for on/off settings."
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="switch-a">Dark mode</Label>
                <p className="text-xs text-slate-500">
                  Toggle the colour scheme
                </p>
              </div>
              <Switch
                id="switch-a"
                checked={switchA}
                onCheckedChange={setSwitchA}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="switch-b">Email notifications</Label>
                <p className="text-xs text-slate-500">
                  Receive updates via email
                </p>
              </div>
              <Switch
                id="switch-b"
                checked={switchB}
                onCheckedChange={setSwitchB}
              />
            </div>
          </div>

          <PreviewRow
            label="Dark mode"
            value={switchA ? "On" : "Off"}
          />
        </SectionCard>

        {/* ── Date / Time ── */}
        <SectionCard
          title="Date Picker"
          description="Calendar popover for selecting a date."
        >
          <div className="space-y-2">
            <Label>Pick a date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 size-4" />
                  {date ? format(date, "PPP") : "Select date…"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="time-input">Time</Label>
            <Input id="time-input" type="time" className="w-full" />
          </div>

          <PreviewRow
            label="Selected date"
            value={date ? format(date, "PPP") : "—"}
          />
        </SectionCard>

        {/* ── Async Select (single) ── */}
        <SectionCard
          title="Async Select — Single"
          description="Options are loaded via a promise. Supports search with debounce."
        >
          <div className="space-y-2">
            <Label>Country</Label>
            <AsyncSelect
              loadOptions={loadCountries}
              value={asyncSingleValue}
              onChange={setAsyncSingleValue}
              placeholder="Select a country…"
              searchPlaceholder="Search countries…"
              debounce={300}
            />
          </div>

          <div className="space-y-2">
            <Label>Disabled</Label>
            <AsyncSelect
              loadOptions={loadCountries}
              placeholder="Not available"
              disabled
            />
          </div>

          <PreviewRow
            label="Selected"
            value={asyncSingleValue ? `${asyncSingleValue.label} (${asyncSingleValue.value})` : "—"}
          />
        </SectionCard>

        {/* ── Async Select (multiple) ── */}
        <SectionCard
          title="Async Select — Multiple"
          description="Select multiple options. Selected items appear as removable badges."
        >
          <div className="space-y-2">
            <Label>Skills</Label>
            <AsyncSelect
              multiple
              loadOptions={loadSkills}
              value={asyncMultiValue}
              onChange={setAsyncMultiValue}
              placeholder="Pick your skills…"
              searchPlaceholder="Search skills…"
              debounce={300}
            />
          </div>

          <PreviewRow
            label="Selected"
            value={asyncMultiValue.length ? asyncMultiValue.map((o) => o.label).join(", ") : "—"}
          />
        </SectionCard>
      </div>

      {/* ── Smart Form demo ── */}
      <FormDemo loadCountries={loadCountries} loadSkills={loadSkills} />
    </div>
  );
}

