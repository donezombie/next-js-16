# /dev/docs — Component Documentation Page

**Date:** 2026-03-31  
**Status:** Approved

---

## Overview

A developer-facing documentation page at `/dev/docs` that provides a full showcase and syntax-highlighted code examples for every component in the project. Intended for internal use during development.

---

## Architecture

### Route

`src/app/[locale]/(dashboard)/dev/docs/page.tsx`

Lives inside the existing `(dashboard)` route group, inheriting the shared sidebar+navbar layout. No authentication changes needed — it's protected by the existing middleware.

### Layout

Three-column layout within the page:

```
[App Sidebar ~260px] | [Docs Nav ~200px] | [Content Area — flex-1]
```

The Docs Nav is a sticky secondary sidebar rendered **within** the page component (not a Next.js `layout.tsx`). The Content Area scrolls independently with anchored component sections.

---

## Docs Nav (left panel)

A sticky `<nav>` with two collapsible groups:

**Smart Form Fields**
- `Form`
- `InputField`
- `RadioField`
- `CheckboxField`
- `SwitchField`
- `SelectField`
- `AsyncSelectField`
- `DateField`

**UI Primitives**
- `Button`
- `Badge`
- `Card`
- `Input`
- `Skeleton`
- `Separator`
- `Tooltip`
- `Dialog`

Each entry is an anchor link (e.g. `#input-field`) that scrolls to the matching section. The active section is highlighted via IntersectionObserver.

---

## Component Entry (right panel)

Each component is rendered as a `<section id="component-name">` containing:

1. **Header** — component name (h2) + one-line description
2. **Props table** — columns: Name | Type | Required | Default | Description
3. **Preview / Code tabs** — two tabs:
   - **Preview**: live interactive demo (same demos as existing `/components` where applicable)
   - **Code**: syntax-highlighted JSX using `react-syntax-highlighter` with the `oneDark` theme
4. **Copy button** — copies the raw code string to clipboard, shows a checkmark confirmation

---

## Components / Files

| File | Action | Purpose |
|------|--------|---------|
| `src/app/[locale]/(dashboard)/dev/docs/page.tsx` | Create | Page entry, assembles layout |
| `src/components/docs/docs-layout.tsx` | Create | Two-panel shell (docs nav + content) |
| `src/components/docs/docs-nav.tsx` | Create | Sticky secondary nav with anchor links |
| `src/components/docs/component-doc.tsx` | Create | Per-component card: header + props table + Preview/Code tabs |
| `src/components/docs/code-block.tsx` | Create | Syntax-highlighted block + copy button |
| `src/components/docs/sections/form-fields.tsx` | Create | Docs entries for all Smart Form Field components |
| `src/components/docs/sections/ui-primitives.tsx` | Create | Docs entries for UI primitive components |
| `src/components/app-sidebar.tsx` | Modify | Add "Docs" nav item under a new "Dev" group |
| `messages/en.json` | Modify | Add `nav.docs = "Docs"` |
| `messages/vi.json` | Modify | Add `nav.docs = "Tài liệu"` |

---

## Dependencies

- `react-syntax-highlighter` — syntax highlighting for code blocks
- `@types/react-syntax-highlighter` — TypeScript types

Install: `npm install react-syntax-highlighter @types/react-syntax-highlighter`

---

## Data Flow

- All doc entries are **static** — no API calls, no React Query
- Live previews reuse existing stateful patterns (local `useState` in each section component)
- Code strings are plain template literals stored alongside each section component
- No i18n on doc content (English only); only the nav label is translated

---

## Error Handling

No special error handling needed — this is a static developer page with no external data dependencies.

---

## Out of Scope

- Search/filter across components
- Version history or changelog
- MDX-based content
- Automated prop extraction from TypeScript source
