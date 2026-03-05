"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AsyncSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface BaseProps {
  /** Async function that receives the current search query and returns options */
  loadOptions: (search: string) => Promise<AsyncSelectOption[]>;
  placeholder?: string;
  searchPlaceholder?: string;
  noOptionsMessage?: string;
  loadingMessage?: string;
  disabled?: boolean;
  className?: string;
  /** Debounce delay in ms for the search query (default: 300) */
  debounce?: number;
}

interface SingleProps extends BaseProps {
  multiple?: false;
  value?: AsyncSelectOption | null;
  onChange?: (value: AsyncSelectOption | null) => void;
}

interface MultipleProps extends BaseProps {
  multiple: true;
  value?: AsyncSelectOption[];
  onChange?: (value: AsyncSelectOption[]) => void;
}

export type AsyncSelectProps = SingleProps | MultipleProps;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = React.useState(value);
  React.useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function AsyncSelect(props: AsyncSelectProps) {
  const {
    loadOptions,
    placeholder = "Select…",
    searchPlaceholder = "Search…",
    noOptionsMessage = "No options found.",
    loadingMessage = "Loading…",
    disabled = false,
    className,
    debounce = 300,
    multiple,
  } = props;

  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [options, setOptions] = React.useState<AsyncSelectOption[]>([]);
  const [loading, setLoading] = React.useState(false);

  const debouncedSearch = useDebounce(search, debounce);

  React.useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    loadOptions(debouncedSearch)
      .then((opts) => { if (!cancelled) setOptions(opts); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [open, debouncedSearch, loadOptions]);

  // ── Single ───────────────────────────────────────────────────────────────────
  if (!multiple) {
    const selected = (props as SingleProps).value ?? null;
    const onChange = (props as SingleProps).onChange;

    function handleSelect(val: string) {
      const opt = options.find((o) => o.value === val) ?? null;
      onChange?.(selected?.value === val ? null : opt);
      setOpen(false);
    }

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className={cn("w-full justify-between font-normal", className)}
          >
            <span className={cn(!selected && "text-muted-foreground")}>
              {selected ? selected.label : placeholder}
            </span>
            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder={searchPlaceholder}
              value={search}
              onValueChange={setSearch}
            />
            <CommandList>
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  {loadingMessage}
                </div>
              ) : (
                <>
                  <CommandEmpty>{noOptionsMessage}</CommandEmpty>
                  <CommandGroup>
                    {options.map((opt) => (
                      <CommandItem
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                        onSelect={handleSelect}
                      >
                        <Check
                          className={cn(
                            "mr-2 size-4",
                            selected?.value === opt.value ? "opacity-100" : "opacity-0",
                          )}
                        />
                        {opt.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  }

  // ── Multiple ─────────────────────────────────────────────────────────────────
  const selected = (props as MultipleProps).value ?? [];
  const onChange = (props as MultipleProps).onChange;
  const selectedValues = selected.map((o) => o.value);

  function handleMultiSelect(val: string) {
    const existing = selected.find((o) => o.value === val);
    if (existing) {
      onChange?.(selected.filter((o) => o.value !== val));
    } else {
      const opt = options.find((o) => o.value === val);
      if (opt) onChange?.([...selected, opt]);
    }
  }

  function removeItem(val: string, e: React.MouseEvent | React.KeyboardEvent) {
    e.stopPropagation();
    onChange?.(selected.filter((o) => o.value !== val));
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full justify-between font-normal",
            selected.length > 0 && "h-auto min-h-10",
            className,
          )}
        >
          <div className="flex flex-wrap gap-1 py-0.5">
            {selected.length === 0 ? (
              <span className="text-muted-foreground">{placeholder}</span>
            ) : (
              selected.map((opt) => (
                <Badge
                  key={opt.value}
                  variant="secondary"
                  className="flex items-center gap-1 text-xs"
                >
                  {opt.label}
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Remove ${opt.label}`}
                    onClick={(e) => removeItem(opt.value, e)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onChange?.(selected.filter((o) => o.value !== opt.value));
                      }
                    }}
                    className="rounded-full outline-none hover:bg-slate-300 focus:bg-slate-300"
                  >
                    <X className="size-3" />
                  </span>
                </Badge>
              ))
            )}
          </div>
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={searchPlaceholder}
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                {loadingMessage}
              </div>
            ) : (
              <>
                <CommandEmpty>{noOptionsMessage}</CommandEmpty>
                <CommandGroup>
                  {options.map((opt) => (
                    <CommandItem
                      key={opt.value}
                      value={opt.value}
                      disabled={opt.disabled}
                      onSelect={handleMultiSelect}
                    >
                      <Check
                        className={cn(
                          "mr-2 size-4",
                          selectedValues.includes(opt.value) ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {opt.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
        {selected.length > 0 && (
          <div className="border-t px-3 py-2 text-xs text-muted-foreground">
            {selected.length} selected
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
