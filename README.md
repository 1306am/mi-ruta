# Mi Ruta

Planificador web móvil para organizar un viaje por días.

**Aplicación:** https://1306am.github.io/mi-ruta/

Esta primera versión incluye Londres y Brujas como ejemplo y permite:

- configurar fechas por ciudad;
- guardar lugares por categoría, prioridad y duración;
- sugerir un itinerario diario;
- reordenar actividades;
- abrir indicaciones en Google Maps;
- guardar los cambios en el dispositivo;
- exportar e importar una copia del viaje.

## Desarrollo local

La aplicación es completamente estática. Para probarla, sirve la carpeta `dist` con cualquier servidor web local.

## Publicación

Cada cambio enviado a la rama `main` se publica automáticamente en GitHub Pages mediante GitHub Actions.

## Privacidad

Los viajes se guardan en el almacenamiento local del navegador. El repositorio contiene únicamente la aplicación y sus datos de demostración, no los viajes personales de sus usuarios.
