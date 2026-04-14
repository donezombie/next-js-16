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

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:

- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:

- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:

- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:

```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
