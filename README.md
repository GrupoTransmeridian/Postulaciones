# Generador de vacantes · Grupo Transmeridian

Generadores de publicaciones de vacantes (1080 × 1080, JPG o PDF), uno por empresa del grupo.

- `index.html`: inicio con las 7 empresas.
- `<empresa>/index.html`: generador de cada empresa.
- `assets/empresas.js`: colores, posición del divisor del logo y fotos de cada empresa.
- `assets/app.js` y `assets/app.css`: código común de todos los generadores.
- `logos/<empresa>.svg`: capa de logos sacada de cada plantilla.
- `img/<empresa>/<tipo>.jpg`: fotos por tipo de puesto.

Para cambiar una foto, reemplaza el archivo en `img/<empresa>/` con el mismo nombre y quita `prov:true` en `assets/empresas.js`.

La tipografía PP Formula no se incluye por licencia: se usa si está instalada o se carga desde la sección «Tipografía».

## Comunicados
- `comunicados/contrans/index.html`: editor de comunicados de GT Contrans (formato ajustado al texto, original 250 × 297 mm, A4, 1080 × 1080, 1080 × 1350 y 1080 × 1920; exporta PDF y JPG).
