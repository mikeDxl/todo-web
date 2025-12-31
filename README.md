# TodoWeb

Aplicacion web de tareas construida con Angular 21 y Angular Material.

## Requisitos

- Node.js 20+ y npm (ver `packageManager` en `package.json`).
- Angular CLI 21 (opcional si usas los scripts de npm).

## Instalacion

```bash
npm install
```

## Configuracion

El frontend consume una API REST configurada en:

- `src/app/services/auth.service.ts`
- `src/app/services/task.service.ts`

Actualiza la base URL si tu backend usa otro host/puerto.

## Desarrollo

```bash
npm run start
```

Luego abre `http://localhost:4200/`.

## Build

```bash
npm run build
```

Los artefactos quedan en `dist/`.

## SSR (server-side rendering)

Compilar y levantar el servidor SSR:

```bash
npm run build:ssr
npm run serve:ssr
```

El servidor queda en `http://localhost:4000/`.

## Tests

```bash
npm run test
```
