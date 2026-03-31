# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run ESLint
```

No test runner is configured.

## Architecture

**Next.js 16 App Router** with a dynamic `[locale]` segment for i18n. All routes live under `src/app/[locale]/`. The `(dashboard)` route group contains protected pages with a shared sidebar+navbar layout.

**Middleware** (`src/proxy.ts`) handles both session auth and next-intl routing. Unauthenticated requests are redirected to `/login`; the session is a simple `"authenticated"` cookie (demo credentials: `admin` / `password`).

**i18n** via `next-intl` with `localePrefix: "as-needed"` — English has no prefix (`/page`), Vietnamese uses `/vi/page`. Messages in `messages/en.json` and `messages/vi.json`. Import navigation from `src/i18n/navigation.ts` (not next/navigation) to get locale-aware `Link`, `redirect`, `useRouter`.

**Smart Form System** (`src/components/ui/form-fields.tsx`) — field components auto-wire to react-hook-form via `useFormContext`, so no `control` or `render` props needed:

```tsx
const form = useForm<T>({ resolver: zodResolver(schema) });
<Form form={form} onSubmit={handleSubmit}>
  <InputField name="email" label="Email" required />
  <SelectField name="role" label="Role" options={roles} required />
</Form>
```

Available: `InputField`, `RadioField`, `SelectField`, `AsyncSelectField`, `CheckboxField`, `SwitchField`, `DateField`.

**Data fetching** uses React Query (`@tanstack/react-query`). The provider is in `src/components/query-provider.tsx` with `staleTime: 60s`. Place hooks in `src/hooks/` and API calls in `src/services/`.

## Key Conventions

- Path alias `@/*` maps to `src/*`
- shadcn/ui components live in `src/components/ui/`; add new ones there
- Use `clsx` + `tailwind-merge` (via `cn()` from `src/lib/utils.ts`) for class merging
- Server actions go in `src/actions/`
- i18n translations must be added to both `messages/en.json` and `messages/vi.json`
