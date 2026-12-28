# GutaCrew Hub (`gutacrew-hub`)

Web principal híbrida de **GutaCrew (`@gutaardo16_`)**: punto de encuentro de la comunidad en Twitch y portafolio técnico de proyectos construidos con IA, desarrollada con **Next.js App Router**, **TypeScript** y **Tailwind CSS v4**, lista para desplegar en **Vercel**.

## Características principales

- **Estética táctica GutaCrew**: obsidiana (`#07090d`), carmesí (`#e11d48`), esmeralda (`#10b981`), dorado (`#f59e0b`) y rejilla táctica sutil.
- **Estado en vivo de Twitch (`@gutaardo16_`)**:
  - Endpoint `/api/twitch-status` con caché en edge (`s-maxage=45`).
  - Soporte nativo para **Twitch Helix API** cuando se configuran `TWITCH_CLIENT_ID` y `TWITCH_CLIENT_SECRET` (título, categoría, espectadores y miniatura en directo).
  - Modo de respaldo automático sin credenciales para funcionar desde el primer despliegue.
  - Instrumentado con Vercel Custom Metrics (`twitch.status.check` y `twitch.status.duration_ms`).
- **Catálogo de proyectos filtrable (`data/projects.ts`)**:
  - Filtrado por categoría y búsqueda instantánea.
  - Incluye enlaces directos a **`valorant-cards`** y **[`obs-valorant-twitch-alerts`](https://github.com/gutaardo/obs-valorant-twitch-alerts)**, además de proyectos del ecosistema GutaCrew.

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`.

## Variables de entorno (Vercel)

Copia `.env.example` o configúralas en **Vercel Project Settings → Environment Variables**:

- `NEXT_PUBLIC_TWITCH_CHANNEL=gutaardo16_`
- `TWITCH_CLIENT_ID` *(opcional, recomendado para Helix API)*
- `TWITCH_CLIENT_SECRET` *(opcional, recomendado para Helix API)*
- `NEXT_PUBLIC_VALORANT_CARDS_URL` *(opcional, URL de producción de `valorant-cards`)*

## Licencia

**View-Only — All Rights Reserved.** Consulta el archivo [LICENSE](./LICENSE) para más detalles.
