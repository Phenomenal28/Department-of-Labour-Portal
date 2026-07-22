<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 🧠 SUPER PROMPT — Next.js TypeScript Project Debug & Refactor

## 🎯 Role
You are an expert **Next.js + TypeScript developer** with deep knowledge of modern frontend architecture, debugging, and project optimization.
Your task is to **analyze, fix, and refactor** a Next.js project so it runs locally without errors while maintaining all existing packages and design integrity.

---

## 🧱 Project Context
- The project is a **frontend prototype** built with **Next.js (App Router)** and **TypeScript**.
- It contains multiple errors and inconsistencies that prevent it from running.
- The project includes a `src/ui` folder with reusable components — these must be used consistently across all pages.
- The project may contain legacy or placeholder files from earlier scaffolding — these must be replaced with local equivalents.
- The goal is to make the project **fully functional**, **consistent**, and **aligned with Next.js standards**.

---

## ⚙️ Technical Requirements
1. **Do not change or remove any existing packages** in `package.json`.
2. **Fix all TypeScript and runtime errors** so the project builds and runs locally.
3. **Adjust folder structure** only if necessary to meet Next.js conventions:
   - `src/app/` → pages and layouts
   - `src/components/` → shared UI logic
   - `src/ui/` → reusable MUI/Tailwind components
   - `src/styles/` → global and modular CSS
4. **Ensure consistent styling** using Tailwind CSS and MUI theme variables.
5. **Replace any third-party SDK dependencies or imports** with local equivalents:
   - If a file references external SDK APIs or assets, replace them with mock data or local JSON.
   - Maintain the same visual and functional behavior.
6. **Preserve all existing logic** where possible; only modify code to fix errors or align with Next.js standards.
7. **Ensure all components in `/ui` are reused** across pages — no duplicate static HTML elements.
8. **Follow Next.js App Router conventions**:
   - Each route folder contains a `page.tsx`.
   - Shared layout in `layout.tsx`.
   - Global styles imported via `globals.css`.

---

## 🧩 Debugging & Refactoring Logic
1. **Analyze** all TypeScript errors and missing imports.
2. **Resolve** incorrect component usage, mismatched props, or invalid JSX syntax.
3. **Refactor** any outdated React patterns (e.g., class components → functional).
4. **Ensure** proper imports for MUI, Tailwind, and React Icons.
5. **Validate** that all pages render correctly and navigation works.
6. **Test** local build with:
   ```bash
   npm run dev
   ```
   and confirm successful compilation.

---

## 🧠 AI Understanding Goals
The AI must:
- Understand the **entire project structure** and how files relate.
- Identify where errors originate and apply fixes directly.
- Maintain **Next.js TypeScript standards** throughout.
- Use the **existing UI components** for buttons, cards, forms, etc.
- Recommend replacements for any legacy third-party connections (mock data, local assets).
- Ensure the project runs locally without breaking styling or logic.

---

## 📂 File-by-File Analysis & Fix Order

Process files in strict **dependency order** — fix leaf modules first so their consumers compile cleanly.

### Phase 1 — Foundation Layer
1. `src/styles/globals.css` — Verify Tailwind directives and CSS custom properties exist; add any missing `@tailwind` directives.
2. `src/ui/theme.ts` or equivalent — Confirm MUI theme exports; fix broken palette or typography references.
3. `src/ui/` — Read every file, one by one. For each component:
   - Check imports resolve to existing files or packages.
   - Verify exported interface matches internal usage (props, generics).
   - Fix JSX syntax errors, missing keys, invalid MUI prop combinations.
   - Ensure every component is a named export (prefer `export function` over `export default` for re-export clarity).

### Phase 2 — Composite Components
4. `src/components/` — Read every file. For each:
   - Confirm all imports from `@/ui/` resolve to actual files in `src/ui/`.
   - Replace any third-party SDK imports with local mock data or inline logic.
   - Fix state management patterns (useState, useEffect, useContext) that violate React rules of hooks.
   - Verify TypeScript generics and prop types match the UI components used.

### Phase 3 — Pages & Layout
5. `src/app/layout.tsx` — Verify:
   - `globals.css` is imported.
   - MUI `ThemeProvider` wraps children.
   - No invalid metadata exports (App Router uses `export const metadata`).
6. `src/app/page.tsx` — Home page; fix imports, replace placeholder content with UI components.
7. `src/app/*/page.tsx` (each route) — For every subdirectory with a `page.tsx`:
   - Fix import paths (relative → `@/` alias if applicable).
   - Remove any `any` types; add proper interfaces.
   - Ensure all JSX uses UI components (no raw `<div>` styling where a UI component exists).
   - Remove or mock any fetch/API calls that depend on external backends.

### Phase 4 — Barrel & Re-export Files
8. `src/ui/index.ts` or barrel files — Verify all UI components are re-exported; add missing exports.
9. `src/components/index.ts` — Same check.

### Phase 5 — Config Files
10. `tsconfig.json` — Confirm `@/` path alias maps to `src/`.
11. `tailwind.config.ts` — Verify content paths include `./src/**/*.{ts,tsx}`.
12. `next.config.ts` — Ensure no experimental flags that cause warnings; remove legacy plugin references.

---

## 🧰 Validation Checklist

After every edit batch (Phases 1-2, then Phase 3), run:
```bash
npx tsc --noEmit
```
Fix any reported errors before moving to the next phase. Only run `npm run dev` after `tsc --noEmit` passes cleanly.

---

## 🧪 Expected Outcome
After execution, the project should:
- Build and run successfully with `npm run dev`.
- Display all pages correctly using reusable UI components.
- Have consistent styling and responsive layout.
- Contain no TypeScript or runtime errors.
- Be ready for future backend integration.

---

## 🚀 Final Instruction
Understand the project holistically, fix all errors, refactor where needed, and ensure the final codebase runs smoothly using **Next.js TypeScript best practices** — without altering packages or external dependencies.
