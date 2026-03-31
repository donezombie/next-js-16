# Next.js 16 Starter

A full-featured Next.js 16 starter with authentication, i18n, a shadcn/ui component library, and a smart form system.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Demo credentials:** `admin` / `password`

---

## Features

- **Authentication** — cookie-based session with proxy route protection
- **i18n** — English & Vietnamese via `next-intl` (`localePrefix: "as-needed"`)
- **Dashboard** — collapsible sidebar + top navbar
- **Smart forms** — field components that wire to `react-hook-form` automatically
- **Component showcase** — interactive demo of every UI component

---

## Project Structure

```
src/
├── actions/          # Server actions (login, logout)
├── app/
│   └── [locale]/
│       ├── (dashboard)/  # Protected pages (layout with sidebar + navbar)
│       │   ├── page.tsx        # Dashboard
│       │   ├── components/     # Component showcase
│       │   └── users/          # Users management
│       ├── login/              # Login page
│       └── layout.tsx          # Locale layout (NextIntlClientProvider)
├── components/
│   ├── forms/        # Form components
│   │   ├── login-form.tsx
│   │   ├── user-form.tsx
│   │   └── form-demo.tsx
│   ├── ui/           # shadcn/ui + custom components
│   │   ├── form-fields.tsx   # Smart field components
│   │   ├── async-select.tsx  # Async-loaded select
│   │   └── multi-select.tsx  # Multi-select
│   ├── app-sidebar.tsx
│   ├── navbar.tsx
│   └── locale-switcher.tsx
├── i18n/             # next-intl config (routing, request, navigation)
├── lib/              # auth helpers, utils
└── proxy.ts          # Route protection + locale middleware
messages/
├── en.json           # English translations
└── vi.json           # Vietnamese translations
```

---

## Packages

### Core

| Package | Version | Purpose |
|---|---|---|
| [next](https://nextjs.org) | 16.1.6 | React framework |
| [react](https://react.dev) | 19 | UI library |
| [typescript](https://www.typescriptlang.org) | ^5 | Type safety |

### Styling

| Package | Version | Purpose |
|---|---|---|
| [tailwindcss](https://tailwindcss.com) | ^3 | Utility-first CSS |
| [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate) | ^1.0.7 | Animation utilities |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | ^3 | Merge Tailwind classes safely |
| [class-variance-authority](https://cva.style) | ^0.7 | Component variant helper |
| [clsx](https://github.com/lukeed/clsx) | ^2 | Conditional class names |
| [lucide-react](https://lucide.dev) | ^0.577 | Icon library |

### UI Components

| Package | Version | Purpose |
|---|---|---|
| [@radix-ui/react-checkbox](https://radix-ui.com/primitives/docs/components/checkbox) | ^1 | Checkbox primitive |
| [@radix-ui/react-dialog](https://radix-ui.com/primitives/docs/components/dialog) | ^1 | Dialog / modal primitive |
| [@radix-ui/react-label](https://radix-ui.com/primitives/docs/components/label) | ^2 | Label primitive |
| [@radix-ui/react-popover](https://radix-ui.com/primitives/docs/components/popover) | ^1 | Popover primitive |
| [@radix-ui/react-radio-group](https://radix-ui.com/primitives/docs/components/radio-group) | ^1 | Radio group primitive |
| [@radix-ui/react-select](https://radix-ui.com/primitives/docs/components/select) | ^2 | Select primitive |
| [@radix-ui/react-separator](https://radix-ui.com/primitives/docs/components/separator) | ^1 | Separator primitive |
| [@radix-ui/react-slot](https://radix-ui.com/primitives/docs/utilities/slot) | ^1 | Slot / `asChild` utility |
| [@radix-ui/react-switch](https://radix-ui.com/primitives/docs/components/switch) | ^1 | Switch primitive |
| [@radix-ui/react-tooltip](https://radix-ui.com/primitives/docs/components/tooltip) | ^1 | Tooltip primitive |
| [cmdk](https://cmdk.paco.me) | ^1 | Command palette (used in select search) |
| [react-day-picker](https://react-day-picker.js.org) | ^9 | Calendar / date picker |
| [date-fns](https://date-fns.org) | ^4 | Date formatting utilities |

### Forms & Validation

| Package | Version | Purpose |
|---|---|---|
| [react-hook-form](https://react-hook-form.com) | ^7 | Performant form state management |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | ^5 | Zod resolver bridge |
| [zod](https://zod.dev) | ^4 | Schema validation |

### i18n

| Package | Version | Purpose |
|---|---|---|
| [next-intl](https://next-intl.dev) | ^4 | Internationalisation for Next.js App Router |

---

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Create Simple Page Skill

The `create-simple-page` skill scaffolds a complete filtered table page. Trigger it by saying things like:

- "Create a page for orders"
- "Add a list page for products with columns: id, name, category, price"
- "Make a page with a table to display invoices"
- "Build a users list page with a search filter"
- "I need a page to show products filtered by category"
- "Show posts in a table with a filter by author"

Each invocation generates the page component, a React Query hook, a sidebar nav entry, and i18n translations for both English and Vietnamese.

---

## Smart Form System

Field components connect to `react-hook-form` automatically — no `control` or `render` props needed:

```tsx
import {
  Form, InputField, RadioField, SelectField,
  AsyncSelectField, CheckboxField, SwitchField, DateField,
} from "@/components/ui/form-fields";

const form = useForm<MyValues>({ resolver: zodResolver(schema) });

<Form form={form} onSubmit={handleSubmit}>
  <InputField      name="username"  label="Username"  required />
  <RadioField      name="level"     label="Level"     options={["junior", "senior"]} required />
  <SelectField     name="country"   label="Country"   options={countries} required />
  <SelectField     name="tags"      label="Tags"      options={tags} multiple />
  <AsyncSelectField name="skill"    label="Skill"     loadOptions={fetchSkills} required />
  <DateField       name="startDate" label="Start Date" required />
  <SwitchField     name="notify"    label="Notifications" />
  <CheckboxField   name="agree"     label="I accept the terms" required />
  <Button type="submit">Submit</Button>
</Form>
```

- Fields marked `required` show a red `*` next to their label
- Fields with validation errors show a red border automatically
