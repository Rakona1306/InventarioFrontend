# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Next.js 15 (App Router, React 19) frontend for an inventory system. UI text and most identifiers are in Spanish. The backend is a separate API expected at `http://localhost:8000/api`.

## Commands

- `npm run dev` — dev server (Next + Turbopack) on :3000
- `npm run build` — production build
- `npm start` — production: runs the custom `server.js` (plain Next handler; the `/a` and `/b` branches are unused boilerplate)
- `npm run lint` — ESLint (`eslint-config-next`)

No test setup exists.

## Authentication — the main gotcha

The JWT lives in **two separate places**, and client vs. server code read different ones:

- **Login** (`app/(auth)/@components/FormLogin.tsx`) POSTs with `withCredentials`, then stores the token in `localStorage.token`. The backend also sets an `access_token` **cookie** via that same request.
- **Client-side** reads `localStorage.token` and sends it as a `Bearer` header: the shared axios instance `apiAuth` (`fonts/helper/global.ts`) and `hooks/useMe.tsx`.
- **Server-side** reads the `access_token` **cookie**: `src/logic/getServerSideProps.ts`.

So SSR and CSR authenticate through different stores. A 401 anywhere redirects to `/login`. There is no `middleware.ts`; gating is done in `app/(admin)/layout.tsx`, which fetches `/me` server-side and redirects on failure.

## Data flow per resource

Each resource (categorias, compras, insumos/productos, movimientos, proveedores, roles, salidas, usuarios) follows the same shape:

1. **Server page** `app/(admin)/dashboard/<resource>/[page]/page.tsx` (`'use server'`) fetches via `getServerSideProps("<resource>/10/<page>")` (10 = page size) and passes the result into a client component.
2. **Client page** `components/modal/<resource>/<Resource>Pagina.tsx` (`'use client'`) seeds local `useState` from the SSR props, renders the list + MUI `Pagination`. Paging calls `router.push('/dashboard/<resource>/<N>')`, which re-runs the server fetch.
3. **Writes** (Agregar/Editar/Eliminar components in the same folder) call `apiAuth` directly, show a `sonner` toast, then usually `window.location.reload()` to refresh the SSR-rendered list.

**Newer resources** (páginas, catálogos, maestros, stock, and product sub-resources: variantes/presentaciones/lotes/proveedores) instead use the generic client-side `components/crud/CrudPagina.tsx`, driven by configs in `components/crud/recursos.tsx` (columns, Formik fields, Yup schema from `src/schemas/RecursosSchemas.ts`). Each `app/(admin)/dashboard/<recurso>/page.tsx` is just `<CrudPagina config={...} />`. API types for every backend route are in `src/interfaces/Api.ts`. Sidebar entries live in `GRUPOS` in `components/estructura/HeaderRender.tsx`, gated by the backend page name.

**One table for everything:** `components/tabla/Tabla.tsx` (`Columna` with `tipo` num/moneda/fecha/siNo for formatting + right-alignment, and `href` to link a cell to its connection). Use it for any new list; `rutas` there maps each entity to its detail view.

**Detail views:** every entity has `app/(admin)/dashboard/<recurso>/[id]/page.tsx` → `components/detalle/DetalleRecurso.tsx` with a config from `components/detalle/detalles.tsx` (backend `GET /<recurso>/{id}/detalle`). Each connection table links onward to its own detail view.

**Reports:** `/dashboard/reportes` (KPI dashboard) and `/dashboard/reportes/[tipo]` → `components/reportes/ReportePagina.tsx` driven by `components/reportes/reportes.tsx`. Filters live in the URL query (shareable, and reports link to each other with pre-set filters); Excel via `xlsx`, PDF via the browser print dialog (`print:hidden` hides the chrome).

React Query (`@tanstack/react-query`) is wired via `context/ReactQueryContext.tsx` but used mainly for `/me`; list data is SSR props + local state, not query cache. Zustand stores in `store/` mostly just hold `currentPage`.

## Conventions

- **Forms**: Formik + Yup. Schemas live in `src/schemas/`. Reuse the shared `components/form/InputForm` and `components/form/Errors`.
- **Modals**: global modal via `context/AdminContext.tsx` (`useAdmin()`); open with `components/buttons/ButtonOpenModal`, rendered by `ModalRender`.
- **Styling**: Tailwind for layout (custom theme in `tailwind.config.ts`), MUI only for `Pagination` and `@mui/x-charts`, `framer-motion` for animation, `react-icons`, `sonner` for toasts, `xlsx` export via `hooks/useExcel`.
- **Path alias**: `@/*` → `src/*` **only**. `components/`, `hooks/`, `fonts/`, `store/`, `context/`, `logic/`, `constants/` sit at the repo root (outside `src/`), so imports to them use long relative paths — match the surrounding file rather than inventing an alias.

## API base URL

Hardcoded to `http://localhost:8000/api` in **two** files that must be kept in sync:
- `src/config/config.ts` (server fetches)
- `fonts/helper/global.ts` (client axios)

`.env` is empty and `constants/apiurl.ts` (`NEXT_PUBLIC_API_URL`) is unused — do not rely on env vars for the API URL as-is.

The codebase carries leftover `console.log` debugging and commented-out code; that is the existing style, not a signal to clean up unless asked.
