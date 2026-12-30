# Portfolio de Matías Narganes

Abrir `preview.html` en el navegador para alternar idiomas y anchos sin servidor. Abrir `index.html` o `es/index.html` para navegar a tamaño real.

## Desarrollo

Usar Node 24. La generación y las pruebas estáticas funcionan sin instalar paquetes.

- `src/data.js` contiene la trayectoria, los proyectos y los datos de contacto.
- `src/build.js` genera las páginas, el sitemap, robots.txt y los PDF mediante `src/resume.js`.
- `assets/site.css` y `assets/site.js` se sirven directamente.
- `npm run build && npm test` regenera y valida los archivos. Incluir los archivos generados junto a las fuentes al versionar.
- `npm start` sirve la carpeta con Python 3 en http://127.0.0.1:8047/.
- Para las pruebas visuales, con ese servidor activo, ejecutar en otra terminal `npm install --no-save --no-package-lock playwright@1.59.1`, `npx playwright install chromium` y `node src/browser.js`. Las capturas quedan en test-results/.

La URL predeterminada para SEO es https://matiasnarganes1.github.io/portfolio/. Para otro dominio indicar SITE_URL con barra final al generar y en CI. El flujo de GitHub Actions solo valida el sitio y guarda capturas. No configura el alojamiento.
