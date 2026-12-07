# Portafolio

En línea: https://lucas-vergara.github.io/portafolio/ (GitHub Pages; cada push a `main` se publica solo).

Mi portafolio: trabajos con contrato (Ozmo · Global Campus, FYNSA, Valuelist, Chita), proyectos freelance para
clientes y las herramientas más grandes que he construido.

- **Estilos:** mi biblioteca v0.36.0, línea **sitio** (paleta grafito) con la línea **3d** en el hero (`Particulas3D`,
  cargada aparte para no frenar el primer pintado).
- **Contenido:** todo en `src/datos.ts` (textos, enlaces, etiquetas). Las cifras del hero salen del largo de las listas.
- **Paneles privados de clientes** (monitor de precios de Etex, gestión de planta de Reinsa): se muestran con maquetas
  con datos inventados (`src/maquetas.tsx`) para no exponer datos de los clientes. Para cambiarlas por una captura,
  dejar el `.jpg` en `public/capturas/` y ponerle `src` al `medio` en `datos.ts`.

## Uso

```bash
npm install
npm run dev          # http://localhost:5173
npm run build
```

## Capturas

`npm run capturas` vuelve a sacar las capturas públicas (1440 × 900) a `public/capturas/`. Con nombres, solo esas:
`npm run capturas -- chita fynsa`.

Las apps con login (panel, proyecto político, hábitos) se capturan desde su servidor local sin login, levantado a mano
en los puertos que dice `scripts/capturar.mjs` (`VITE_AUTH_DESACTIVADA=1 npx vite --port 5301` en `panel-proyectos/web`,
etc.), y luego `npm run capturas -- panel politico habitos`.

## Revisión visual

```bash
npm run build && npx vite preview --port 4173 &
node scripts/revisar.mjs     # página completa a 390, 768 y 1440 px en /tmp/portafolio-revision
```
