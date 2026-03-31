"use client";

import * as React from "react";
import {
  FormProvider,
  useFormContext,
  type UseFormReturn,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MultiSelect, type MultiSelectOption } from "@/components/ui/multi-select";
import { AsyncSelect, type AsyncSelectOption } from "@/components/ui/async-select";

// ─── Option helpers ────────────────────────────────────────────────────────────

type RawOption = string | { value: string; label: string; disabled?: boolean };

function normalise(opt: RawOption): { value: string; label: string; disabled?: boolean } {
  return typeof opt === "string" ? { value: opt, label: opt } : opt;
}

// ─── Shared label with optional required asterisk ─────────────────────────────

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <FormLabel>
      {label}
      {required && (
        <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
      )}
    </FormLabel>
  );
}

// ─── Error border class helper ────────────────────────────────────────────────

const errorBorder = "border-destructive focus-visible:ring-destructive";

// ─── Form wrapper ──────────────────────────────────────────────────────────────

interface FormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (data: T) => void | Promise<void>;
  children: React.ReactNode;
  className?: string;
}

export function Form<T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: FormProps<T>) {
  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("space-y-4", className)}
      >
        {children}
      </form>
    </FormProvider>
  );
}

// Re-exported for advanced usage
export { FormMessage, FormDescription };
export type { MultiSelectOption } from "@/components/ui/multi-select";
export type { AsyncSelectOption } from "@/components/ui/async-select";

// ─── InputField ───────────────────────────────────────────────────────────────

interface InputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  disabled?: boolean;
  autoComplete?: string;
  className?: string;
  suppressHydrationWarning?: boolean;
}

export function InputField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  ...inputProps
}: InputFieldProps<T>) {
  const { control } = useFormContext<T>();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem>
          {label && <FieldLabel label={label} required={required} />}
          <FormControl>
            <Input
              {...inputProps}
              {...field}
              value={field.value ?? ""}
              className={cn(fieldState.error && errorBorder, inputProps.className)}
            />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// ─── RadioField ───────────────────────────────────────────────────────────────

interface RadioFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  options: RawOption[];
  disabled?: boolean;
  className?: string;
}

export function RadioField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  options,
  disabled,
}: RadioFieldProps<T>) {
  const { control } = useFormContext<T>();
  const normalised = options.map(normalise);
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem>
          {label && <FieldLabel label={label} required={required} />}
          <FormControl>
            <RadioGroup
              value={field.value ?? ""}
              onValueChange={field.onChange}
              disabled={disabled}
              className={cn(
                "flex flex-col gap-2 rounded-md p-1",
                fieldState.error && "rounded-md border border-destructive p-2",
              )}
            >
              {normalised.map((opt) => (
                <div key={opt.value} className="flex items-center gap-2">
                  <RadioGroupItem
                    value={opt.value}
                    id={`${String(name)}-${opt.value}`}
                    disabled={opt.disabled}
                  />
                  <Label
                    htmlFor={`${String(name)}-${opt.value}`}
                    className={cn(
                      "cursor-pointer font-normal",
                      opt.disabled && "cursor-not-allowed text-muted-foreground",
                    )}
                  >
                    {opt.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// ─── CheckboxField ────────────────────────────────────────────────────────────

interface CheckboxFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
}

export function CheckboxField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  disabled,
}: CheckboxFieldProps<T>) {
  const { control } = useFormContext<T>();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem
          className={cn(
            "flex flex-row items-start gap-3 space-y-0 rounded-md border p-3",
            fieldState.error && "border-destructive",
          )}
        >
          <FormControl>
            <Checkbox
              checked={!!field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          </FormControl>
          <div className="space-y-1 leading-none">
            {label && (
              <FormLabel className="cursor-pointer font-normal">
                {label}
                {required && (
                  <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
                )}
              </FormLabel>
            )}
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  );
}

// ─── SwitchField ──────────────────────────────────────────────────────────────

interface SwitchFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
}

export function SwitchField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  disabled,
}: SwitchFieldProps<T>) {
  const { control } = useFormContext<T>();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem
          className={cn(
            "flex flex-row items-center justify-between rounded-md border p-3",
            fieldState.error && "border-destructive",
          )}
        >
          <div className="space-y-0.5">
            {label && (
              <FormLabel className="font-normal">
                {label}
                {required && (
                  <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
                )}
              </FormLabel>
            )}
            {description && <FormDescription>{description}</FormDescription>}
          </div>
          <FormControl>
            <Switch
              checked={!!field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

// ─── SelectField ──────────────────────────────────────────────────────────────

interface SelectFieldSingleProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  options: RawOption[];
  multiple?: false;
  placeholder?: string;
  disabled?: boolean;
}

interface SelectFieldMultipleProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  options: RawOption[];
  multiple: true;
  placeholder?: string;
  disabled?: boolean;
}

type SelectFieldProps<T extends FieldValues> =
  | SelectFieldSingleProps<T>
  | SelectFieldMultipleProps<T>;

export function SelectField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  options,
  multiple,
  placeholder,
  disabled,
}: SelectFieldProps<T>) {
  const { control } = useFormContext<T>();
  const normalised: MultiSelectOption[] = options.map(normalise);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) =>
        multiple ? (
          <FormItem>
            {label && <FieldLabel label={label} required={required} />}
            <FormControl>
              <MultiSelect
                multiple
                options={normalised}
                value={(field.value as MultiSelectOption[]) ?? []}
                onChange={field.onChange}
                placeholder={placeholder}
                disabled={disabled}
                className={cn(fieldState.error && errorBorder)}
              />
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        ) : (
          <FormItem>
            {label && <FieldLabel label={label} required={required} />}
            <FormControl>
              <MultiSelect
                options={normalised}
                value={(field.value as MultiSelectOption | null) ?? null}
                onChange={field.onChange}
                placeholder={placeholder}
                disabled={disabled}
                className={cn(fieldState.error && errorBorder)}
              />
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }
    />
  );
}

// ─── AsyncSelectField ─────────────────────────────────────────────────────────

interface AsyncSelectFieldSingleProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  loadOptions: (search: string) => Promise<AsyncSelectOption[]>;
  multiple?: false;
  placeholder?: string;
  searchPlaceholder?: string;
  debounce?: number;
  disabled?: boolean;
}

interface AsyncSelectFieldMultipleProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  loadOptions: (search: string) => Promise<AsyncSelectOption[]>;
  multiple: true;
  placeholder?: string;
  searchPlaceholder?: string;
  debounce?: number;
  disabled?: boolean;
}

type AsyncSelectFieldProps<T extends FieldValues> =
  | AsyncSelectFieldSingleProps<T>
  | AsyncSelectFieldMultipleProps<T>;

export function AsyncSelectField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  loadOptions,
  multiple,
  placeholder,
  searchPlaceholder,
  debounce,
  disabled,
}: AsyncSelectFieldProps<T>) {
  const { control } = useFormContext<T>();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) =>
        multiple ? (
          <FormItem>
            {label && <FieldLabel label={label} required={required} />}
            <FormControl>
              <AsyncSelect
                multiple
                loadOptions={loadOptions}
                value={(field.value as AsyncSelectOption[]) ?? []}
                onChange={field.onChange}
                placeholder={placeholder}
                searchPlaceholder={searchPlaceholder}
                debounce={debounce}
                disabled={disabled}
                className={cn(fieldState.error && errorBorder)}
              />
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        ) : (
          <FormItem>
            {label && <FieldLabel label={label} required={required} />}
            <FormControl>
              <AsyncSelect
                loadOptions={loadOptions}
                value={(field.value as AsyncSelectOption | null) ?? null}
                onChange={field.onChange}
                placeholder={placeholder}
                searchPlaceholder={searchPlaceholder}
                debounce={debounce}
                disabled={disabled}
                className={cn(fieldState.error && errorBorder)}
              />
            </FormControl>
            {description && <FormDescription>{description}</FormDescription>}
            <FormMessage />
          </FormItem>
        )
      }
    />
  );
}

// ─── DateField ────────────────────────────────────────────────────────────────

interface DateFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  description?: string;
  required?: boolean;
  placeholder?: string;
  disabled?: boolean;
}

export function DateField<T extends FieldValues>({
  name,
  label,
  description,
  required,
  placeholder = "Pick a date…",
  disabled,
}: DateFieldProps<T>) {
  const { control } = useFormContext<T>();
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem>
          {label && <FieldLabel label={label} required={required} />}
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  disabled={disabled}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !field.value && "text-muted-foreground",
                    fieldState.error && errorBorder,
                  )}
                >
                  <CalendarIcon className="mr-2 size-4" />
                  {field.value ? format(field.value as Date, "PPP") : placeholder}
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value as Date | undefined}
                onSelect={field.onChange}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
