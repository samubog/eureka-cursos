# EUREKA - Starter (Web + API)
Este repo es un *starter* para la plataforma EUREKA. Contiene:
- Frontend Next.js (páginas básicas: Home, Course, Profile)
- API endpoint para generar certificados (pages/api/generate-cert.js)
- Script para importar `data/eureka_courses.csv` a Supabase
- CSV con 200 cursos (placeholder youtube_id)

## Requerimientos
- Node 18+
- Crear proyecto en Supabase y obtener `SUPABASE_URL` y `SUPABASE_SERVICE_KEY`
- Añadir variables de entorno en `.env.local` (ver archivo)

## Scripts
- `npm run dev` — correr app en desarrollo
- `node scripts/import_courses.js` — importar CSV a Supabase (necesita vars de entorno)

## Notas
Este es un scaffold inicial. Revisá `pages/api/generate-cert.js` para ajustar el diseño del PDF y la lógica de verificación.
