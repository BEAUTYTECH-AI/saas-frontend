# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BeautyChat — SaaS frontend for automating salon/spa bookings via AI and WhatsApp. Early-stage Next.js app deployed on Vercel.

## Commands

- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — ESLint (core-web-vitals + typescript rules)

No test framework is configured yet.

## Tech Stack

- **Next.js 16** with App Router (`src/app/`)
- **React 19** with React Compiler enabled (`reactCompiler: true` in next.config.ts)
- **Tailwind CSS v4** — uses `@import "tailwindcss"` syntax, configured via `@tailwindcss/postcss`
- **shadcn/ui** (base-nova style) — configured in `components.json`; add components via `npx shadcn add <component>`. Output goes to `src/components/ui/`.
- **@base-ui/react** — headless UI primitives (alongside shadcn)
- **Supabase** (`@supabase/ssr` + `@supabase/supabase-js`) — auth and database
- **TypeScript** in strict mode
- Path alias: `@/*` maps to `./src/*`

## Architecture

### Authentication Flow

Auth is implemented as defense-in-depth with two layers:

1. **Middleware** (`src/middleware.ts`) — runs on every request, calls `supabase.auth.getUser()` (server-validated, not just cookie-read) to refresh tokens and protect routes. Never call `getSession()` here — it can be desynchronized.
2. **Server Components** (e.g., `src/app/dashboard/page.tsx`) — call `getUser()` again as a second check against the Supabase Auth server, even though middleware already ran.

Routes: `/` → redirects to `/login` → middleware redirects to `/dashboard` if session exists.

Protected routes are listed in `PROTECTED_ROUTES` in `src/middleware.ts`.

### Supabase Clients

Two separate clients — never mix them:

- **Browser** (`src/lib/supabase.ts`) — singleton via module-level cache. Call `createClient()` once at module level in Client Components, not inside render.
- **Server** (`src/lib/supabase-server.ts`) — async factory `createServerSupabaseClient()`. Use in Server Components, Server Actions, and Route Handlers.
- **Env vars** (`src/lib/env.ts`) — single source of truth for `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Always import `getEnvVars()` instead of reading `process.env` directly.

### CSS Pattern

The login page (`src/app/login/page.tsx`) uses **custom CSS classes** defined in `src/app/globals.css` (`.login-bg`, `.login-input`, `.login-btn`, etc.) rather than Tailwind utilities, to implement the Glow Minimalista style. New pages should use **Tailwind utilities + shadcn components** unless they need the same bespoke visual treatment.

## Important Notes

- **Next.js 16 has breaking changes** from earlier versions. Before writing Next.js code, consult the docs at `node_modules/next/dist/docs/` to verify current API conventions (see AGENTS.md).
- Vercel PR preview deployments are disabled (`vercel.json` → `github.silent: true`).

---

# BeautyChat - Guia de Diseno

## Identidad Visual

**Nombre:** BeautyChat (todo junto)
**Descripcion:** Software para automatizar reservas en salones de belleza y spas usando IA y WhatsApp.

## Paleta de Colores

### Colores Principales
- **Negro profundo:** #0A0A0A (fondo principal)
- **Morado royal:** #6B4E9E (elementos secundarios, estados hover)
- **Morado claro:** #8B6BBF (acentos, mensajes de IA)
- **Dorado champagne:** #C9A55C (CTAs, acentos importantes)
- **Dorado claro:** #E8D4A8 (highlights)

### Fondos y Gradientes
- **Fondo principal:** `linear-gradient(145deg, #0A0A0A 0%, #1A1A2E 50%, #16213E 100%)`
- **Boton primario:** `linear-gradient(135deg, #6B4E9E 0%, #8B6BBF 50%, #6B4E9E 100%)`
- **Glow morado:** `radial-gradient(circle, rgba(107, 78, 158, 0.35) 0%, transparent 70%)`
- **Glow dorado:** `radial-gradient(circle, rgba(201, 165, 92, 0.25) 0%, transparent 70%)`

### Neutros
- Blanco: #FFFFFF
- Gris texto secundario: #6B6B6B
- Bordes sutiles: rgba(255, 255, 255, 0.1)

## Estilo Visual: "Glow Minimalista"

### Caracteristicas
1. **Efectos de glow** - Luces difusas moradas y doradas que pulsan suavemente
2. **Glassmorphism** - Inputs con `backdrop-filter: blur(10px)` y fondos semi-transparentes
3. **Bordes redondeados** - Radio de 14px para inputs y botones
4. **Animaciones sutiles** - Float para el logo, pulse para los glows, gradient-shift para botones
5. **Lineas decorativas** - En las esquinas de la pantalla (desktop)

### Inputs
```css
.input {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 18px 20px;
  color: #FFFFFF;
  backdrop-filter: blur(10px);
}

.input:focus {
  border-color: rgba(201, 165, 92, 0.5);
  box-shadow: 0 0 25px rgba(201, 165, 92, 0.15), inset 0 0 25px rgba(201, 165, 92, 0.03);
}
```

### Boton Primario
```css
.btn-primary {
  background: linear-gradient(135deg, #6B4E9E 0%, #8B6BBF 50%, #6B4E9E 100%);
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
  border-radius: 14px;
  padding: 20px;
  color: #FFFFFF;
  font-weight: 500;
  box-shadow: 0 6px 30px rgba(107, 78, 158, 0.4);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 40px rgba(107, 78, 158, 0.5);
}
```

### Labels
```css
.label {
  color: rgba(255, 255, 255, 0.5);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}
```

## Animaciones CSS

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

## Logo

El logo de BeautyChat es una burbuja de chat dorada con:
- Anillo morado que enmarca el centro
- Letra "B" central en tipografia serif
- Corona dorada inclinada en la esquina superior derecha
- Efecto 3D metalizado

**Archivo:** `public/logo.png` (usar version con fondo transparente)

## Pantalla de Login

### Estructura
1. Fondo con gradiente oscuro + efectos de glow
2. Lineas decorativas en esquinas (solo desktop)
3. Logo centrado con animacion float y glow dorado detras
4. Titulo "BeautyChat" + tagline
5. Formulario con inputs estilizados
6. Boton primario con gradiente animado
7. Mensaje de error en rojo con fondo semi-transparente

### Elementos del Formulario
- Input email: label "CORREO ELECTRONICO"
- Input password: label "CONTRASENA"
- Boton: "Iniciar sesion" / "Iniciando sesion..." (loading)
- Error: texto rojo en caja con borde rojo sutil

## Tipografia

- **Font family:** Inter, -apple-system, BlinkMacSystemFont, sans-serif
- **Titulos:** font-weight 500, letter-spacing -0.5px
- **Labels:** font-weight 400, uppercase, letter-spacing 1.5px
- **Botones:** font-weight 500, letter-spacing 0.5px

## Responsive

- Mobile: padding reducido, logo mas pequeno (100-120px)
- Desktop: lineas decorativas visibles, mas espaciado
