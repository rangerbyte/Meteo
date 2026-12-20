# Meteorología

Aplicación web para el móvil: tiempo actual e informe del punto en el que estás.

- Tiempo actual por ubicación o buscando una localidad.
- Informe de ubicación: término municipal, paraje, coordenadas UTM (ETRS89), altitud, última lluvia y las seis horas anteriores.
- Humedad del combustible fino muerto y probabilidad de ignición, con las tablas del Manual de Campo BIIF CyL.
- Exportación del informe en PDF o en código QR.

## Publicar en GitHub Pages

1. Crea un repositorio y sube todo el contenido de esta carpeta a la raíz.
2. En **Settings > Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. Abre la dirección que indica GitHub y añade la app a la pantalla de inicio.

Al cambiar cualquier archivo, sube el número de versión en `sw.js`.

## Fuentes

Open-Meteo (tiempo, lluvia y altitud), IGN (municipios y topónimos), Catastro (parcelas) y BigDataCloud (nombre del lugar).
Los datos son estimaciones de modelo y no sustituyen a las fuentes oficiales.
