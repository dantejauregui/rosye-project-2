# Rosye Mandalas

- `/` servicios
- `/pintar` círculo para pintar y enviar por WhatsApp

## Antes de publicar
1. Pon el número real en `frontend/src/config.js`.
2. Cambia los textos de servicios (son de ejemplo) en `frontend/src/i18n/es.json` y `en.json`.

## Ejecutar
    docker compose up -d --build --remove-orphans
Abre http://localhost:8080. Sin Docker: `cd frontend && npm install && npm run dev`.

## Publicar
Es una web estática: en Vercel o Netlify usa `frontend` como carpeta base, `npm run build` como comando y `dist` como salida (en Netlify agrega la redirección `/* /index.html 200`).
Compartir la imagen directamente requiere HTTPS (o localhost).

## Colores y grosor
`frontend/src/palette.js`
