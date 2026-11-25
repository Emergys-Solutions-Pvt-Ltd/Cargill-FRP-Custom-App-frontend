# CLAUDE.md

Cargill Freight Processing: a React front end for viewing freight invoices and managing users. All data comes from a separate Express backend through `/api`.

## Stack
- React 19 + Vite, plain JavaScript (`.jsx` / `.js`, no TypeScript)
- **Tailwind CSS + shadcn/ui** for styling and UI primitives
- React Context for shared state (`src/context/`)
- Axios for API calls (`src/services/network.service.js`)
- React Router 7, lucide-react icons

## Commands
- `npm run dev`: dev server on port 5174; `/api` is forwarded to the backend on `localhost:4200`
- `npm run build`: production build
- `npm run lint`: oxlint

## Project structure
```
src/
  components/common/   shared reusable components (build pages from these)
  components/ui/       shadcn/ui generated primitives
  components/          layouts and feature components
  constants/           colors and other constants
  context/             AuthContext, LanguageContext
  hooks/               reusable hooks
  locales/             en.json, es.json
  pages/               route pages
  services/            API and storage (axios client, auth, statuses)
  utils/               shared helper functions
```

## How to work on a change
- **Change only what the prompt asks for.** Don't refactor, rename, reformat or "clean up" unrelated code, and don't add features nobody requested. If something else looks wrong, mention it instead of changing it.
- **Don't break existing functionality.** Before editing, check where the code you're changing is used. After editing, run `npm run lint` and `npm run build`. Check that the affected pages still work, including the other pages that use a changed component or helper, and both languages.
- **Keep code short and simple.** Write the least code that does the job clearly. No speculative abstractions, unused options or dead code.
- **Make code easy to read.** Use clear, descriptive names for variables and functions (e.g. `fetchInvoices`, `isAdminUser`, `selectedTeam`, not `data2`, `fn`, `tmp`). Keep functions small and focused on one job.
- **Ask instead of guessing.** If a requirement is unclear, or a change would affect several pages, ask before making it.
- **Don't add packages without asking.** First check whether the existing stack (shadcn/ui, lucide-react, axios, React Router) already covers the need.
- **Never commit or push anything.** The developer handles all git commits and pushes.

## Rules

### 1. All text goes through the locale files
- Never hard-code text a user can see in JSX. This includes headings, labels, buttons, placeholders, tooltips (`title`), `aria-label`, empty states, toasts and error messages.
- For every new string, add the key to **both** `src/locales/en.json` and `src/locales/es.json`, with the same key and a proper Spanish translation. The two files must always have the same set of keys.
- Use `t` from `LanguageContext`:
  ```jsx
  const { t } = useContext(LanguageContext);
  t('invoiceId')                       // plain text
  t('confirmDeleteUser', { name })     // fills "{name}" in the translated text
  ```
- Key names are camelCase and describe the meaning, e.g. `noInvoicesFound`, `addMember`.
- Before adding a key, check whether one with the same meaning already exists and reuse it.

### 2. Use common, reusable components only
- Build pages from components in `src/components/common/`, which are built on shadcn/ui primitives. Examples: buttons, inputs, selects, modals, confirm dialogs, tables, pager, badges, typography.
- Before writing new UI, check `src/components/common/` (and existing components such as `Modal`, `ConfirmDialog`, `Pager`, `SortableHeader`) for something that already does the job.
- If a UI pattern is needed in more than one place, or is likely to be, make it a common component and use it everywhere. Don't copy markup between pages.
- Pages must not use raw HTML controls (`<button>`, `<input>`, `<select>`, `<table>`) directly when a common component exists.
- Common components take their text from props or `t()`. They never contain hard-coded text or colors.

### 3. Typography
- All text styling (headings, body, captions, labels) comes from the shared Typography component or file.
- Don't set font size, weight or line height directly in pages. If a new text style is needed, add a variant to the typography file.

### 4. No hard-coded colors
- Never write color values anywhere in components, pages or inline styles. This means no hex, `rgb()`/`rgba()`, `hsl()` or named colors, no Tailwind arbitrary colors like `bg-[#fff]`, and no raw Tailwind palette classes like `text-red-500`.
- All colors are defined in the colors constants file in `src/constants/`. The Tailwind theme / shadcn CSS variables read from it, and code uses only those theme tokens (e.g. `bg-primary`, `text-muted-foreground`, `border-border`).
- If a new color is needed, add it to the colors constants file first (and to the theme mapping), then use the token.

### 5. Shared logic goes in `src/utils/`
- Any logic used in more than one place belongs in `src/utils/`. Examples: formatting dates, numbers or currency, building names or initials, validating emails, mapping API data.
- Before writing a helper inside a component, check `src/utils/` for an existing one.
- Utils are pure functions with no React or side effects. Reusable stateful logic goes in `src/hooks/` instead.

### 6. State and API calls
- Shared app-wide state lives in React Context (`src/context/`). Use `AuthContext` for the user and permissions and `LanguageContext` for language and `t`.
- All HTTP calls go through `apiClient` from `src/services/network.service.js`. Never create a new axios instance or call `fetch` directly. `apiClient` already adds the auth token and handles 401s.
- Keep API calls for a feature in a service file in `src/services/` rather than spreading endpoint URLs through components.

## Checklist before finishing a change
- [ ] Only the requested changes were made; nothing unrelated touched
- [ ] Existing functionality still works (lint and build pass, affected pages checked)
- [ ] Code is short, simple and uses clear names
- [ ] No new packages added without approval; nothing committed or pushed
- [ ] No visible text hard-coded; new keys added to both `en.json` and `es.json`
- [ ] Built from common components; any new reusable pattern extracted into `components/common/`
- [ ] Text styled through the typography file
- [ ] No hard-coded colors; any new color added to the colors constants file
- [ ] Repeated logic moved into `src/utils/`
- [ ] API calls go through `apiClient`
- [ ] `npm run lint` passes
