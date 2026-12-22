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

## Acceso con contraseña
La contraseña se pide solo en la portada. Las páginas de cada empresa y el editor de comunicados se abren con la sesión de la portada; si alguien entra directo sin haberla ingresado, lo lleva a la portada y luego lo devuelve.

Las páginas `.html` están cifradas con [StatiCrypt](https://github.com/robinmoisson/staticrypt) (AES-256) y piden contraseña al abrirse.
La contraseña es la misma para este sitio y para el otro generador del grupo, y la opción «Recordar en este equipo» la guarda 30 días.
La contraseña no se guarda en este repositorio.

Para editar una página: descífrala, haz el cambio y vuelve a cifrarla con el mismo salt, para que «Recordar» siga funcionando entre páginas:

```bash
npx staticrypt ruta/index.html --decrypt -p "CONTRASEÑA" -d .
npx staticrypt ruta/index.html -p "CONTRASEÑA" -s de96ad93423a5026ff85105b75cd1e8c --remember 30 -c false -d ruta
```
(El salt no es secreto.)
