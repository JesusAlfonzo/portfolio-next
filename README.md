# Jesús Alfonzo — Portfolio

Portafolio personal construido con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS v4**, diseñado bajo un sistema **Bento Grid arquitectónico, editorial y monocromático** con soporte dual Light / Dark (GitHub Dark Dimmed).

## Stack

- **Framework:** Next.js 16 (Turbopack + React Compiler)
- **UI & Estilos:** Tailwind CSS v4, Geist Sans & Geist Mono, Lucide Icons
- **Temas:** `next-themes` (Light `#ffffff` / GitHub Dark Dimmed `#22272e`)
- **Analítica:** `@vercel/analytics`

## Estructura

```text
app/
├── globals.css          # Tokens de tema Light/Dark y tipografía Geist
├── layout.tsx           # Layout raíz, fuentes, metadata SEO y ThemeProvider
└── page.tsx             # Entrada principal
components/
├── bento/
│   ├── bento-icons.tsx      # Íconos SVG monocromáticos (stroke-width 1.5)
│   ├── bento-portfolio.tsx  # Grilla arquitectónica principal y barra inferior
│   └── theme-toggle.tsx     # Toggle discreto Light/Dark
└── layout/
    └── theme-provider.tsx   # Wrapper de next-themes
data/
└── portfolio.ts         # Datos del perfil, enfoque, proyectos, stack y certificaciones
types/
└── portfolio.ts         # Tipos TypeScript del portafolio
public/
└── snx04.webp           # Fotografía principal de perfil
```

## Desarrollo local

```bash
pnpm install
pnpm dev
```

## Verificación y build

```bash
pnpm exec tsc --noEmit
pnpm run lint
pnpm run build
```
