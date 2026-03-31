---
name: create-simple-page
description: >
  Generates a complete filtered table page for this Next.js app. Use this skill whenever the user wants to add a new page that displays a list of data in a table with filters — even if they say things like "create a page for orders", "add a users list", "make a page with a table", "I need a page to display products", "build a list page", "show me items in a table", or any variation. The skill scaffolds the full feature: the page component, a React Query hook, sidebar nav entry, and i18n translations in both English and Vietnamese.
---

## What this skill produces

For a described entity (e.g. "orders" with columns id, customer, status, total), this skill generates:

1. **Page** — `src/app/[locale]/(dashboard)/[page-name]/page.tsx`
2. **Hook** — `src/hooks/use[EntityName].ts`
3. **Sidebar nav** — adds entry to `src/components/app-sidebar.tsx`
4. **i18n** — adds translation keys to `messages/en.json` and `messages/vi.json`

---

## Step 1: Gather info from the user

Before writing any code, confirm:

- **Entity name** (singular + plural): e.g. "order" / "orders"
- **Columns**: name, type, and whether it's filterable (e.g. `status` → select filter; `name` or `id` → text search)
- **API endpoint**: URL to fetch the list from (e.g. `https://jsonplaceholder.typicode.com/todos`)
- **Icon**: suggest a relevant Lucide icon from the existing set (`LayoutDashboard`, `Users`, `ListTodo`, `SquareStack`, etc.) or let user pick. Import from `lucide-react`.
- **Filters**: which columns get a text search input, which get a select dropdown (with what options)

If the user's initial message is detailed enough, infer these and proceed — but confirm if anything is ambiguous.

---

## Step 2: Generate the React Query hook

File: `src/hooks/use[EntityName].ts`

Pattern to follow (based on `src/hooks/useTodos.ts`):

```ts
"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// Define the type for one [entity]
export interface [EntityName] {
  // one field per column
}

async function fetch[EntityName]s(): Promise<[EntityName][]> {
  const { data } = await axios.get<[EntityName][]>("[api-url]");
  return data;
}

export function use[EntityName]s() {
  return useQuery<[EntityName][]>({
    queryKey: ["[entity-plural]"],
    queryFn: fetch[EntityName]s,
  });
}
```

---

## Step 3: Generate the page

File: `src/app/[locale]/(dashboard)/[page-name]/page.tsx`

### Page structure

```
"use client"

imports → type imports → component

Filter bar (top):
  - One <Input> for text search (searches across key text columns)
  - One <Select> per enum/status column

Table:
  - <table> with <thead> (column headers) and <tbody> (rows)
  - Empty state row when no results match the filters
  - Loading skeleton rows when isLoading
  - Error message when isError

All visible strings go through useTranslations()
```

### Filtering logic

Use `useMemo` to compute the filtered rows from the raw data:

```ts
const filtered = useMemo(() => {
  if (!data) return [];
  return data.filter((item) => {
    const matchesSearch =
      !search ||
      item.textColumn.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
}, [data, search, statusFilter]);
```

Adjust for whichever columns the user wants to filter on.

### Full page template

```tsx
"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { use[EntityName]s } from "@/hooks/use[EntityName]s";

export default function [EntityName]sPage() {
  const t = useTranslations("[entity-plural]");
  const { data, isLoading, isError } = use[EntityName]s();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all"); // one per select filter — never use "" as a value

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((item) => {
      // filter logic here
    });
  }, [data, search, statusFilter]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder={t("searchPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        {/* One Select per enum/status filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder={t("filterByStatus")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("all")}</SelectItem>
            {/* options */}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {/* one <th> per column with text-left px-4 py-3 font-medium */}
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={N} className="px-4 py-8 text-center text-muted-foreground">
                  {t("loading")}
                </td>
              </tr>
            )}
            {isError && (
              <tr>
                <td colSpan={N} className="px-4 py-8 text-center text-destructive">
                  {t("error")}
                </td>
              </tr>
            )}
            {!isLoading && !isError && filtered.length === 0 && (
              <tr>
                <td colSpan={N} className="px-4 py-8 text-center text-muted-foreground">
                  {t("noResults")}
                </td>
              </tr>
            )}
            {filtered.map((item) => (
              <tr key={item.id} className="border-t hover:bg-muted/30 transition-colors">
                {/* one <td> per column with px-4 py-3 */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Result count */}
      {!isLoading && (
        <p className="text-sm text-muted-foreground">
          {t("showing", { count: filtered.length, total: data?.length ?? 0 })}
        </p>
      )}
    </div>
  );
}
```

Use `<Badge>` from `@/components/ui/badge` for status/enum columns. Pick badge variants (`default`, `secondary`, `destructive`, `outline`) based on the semantic meaning of each status value.

---

## Step 4: Update the sidebar

File: `src/components/app-sidebar.tsx`

Add to the `navItems` array:

```ts
{ label: t("[entity-plural]"), href: "/[page-name]", icon: [ChosenIcon] },
```

Import the icon from `lucide-react` if not already imported.

---

## Step 5: Update i18n messages

Add a new top-level key `"[entity-plural]"` in both `messages/en.json` and `messages/vi.json`.

**English** (`messages/en.json`):
```json
"[entity-plural]": {
  "title": "[Entity] List",
  "searchPlaceholder": "Search by [field]...",
  "filterByStatus": "Filter by status",
  "all": "All",
  "loading": "Loading...",
  "error": "Failed to load data.",
  "noResults": "No results found.",
  "showing": "{count} of {total} items"
}
```

Also add `"[entity-plural]": "[Entity Name]"` under the `"nav"` key in both files.

**Vietnamese** (`messages/vi.json`): translate all values to Vietnamese. Use natural, friendly Vietnamese — e.g. "Đang tải..." for "Loading...", "Không tìm thấy kết quả." for "No results found.", "Hiển thị {count} / {total} mục" for the count.

---

## Quality checks before finishing

- All string literals visible to the user go through `t()` — no hardcoded English strings in JSX
- The `colSpan` value on empty/loading/error rows matches the actual number of columns
- The hook's `queryKey` is unique (won't collide with other hooks)
- The page directory matches the `href` used in the sidebar nav item
- Both `en.json` and `vi.json` have the new keys
- The icon import is present in `app-sidebar.tsx`
