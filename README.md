# PROJECT CONTROL 360 V5.4 integrada

Contiene la aplicación completa de la versión adjunta con los botones **+ Agregar** en Proyectos (Tipo, Área, Contratista y Estado), el Service Worker V5.4 corregido y el paquete PWA para GitHub Pages.

## Publicación
1. Dentro de la aplicación publicada, **Respaldo > Descargar JSON**.
2. Sube **todo el contenido de esta carpeta**, no la carpeta contenedora, a la raíz de tu repositorio GitHub.
3. Comprueba `index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll` y `icons/`.
4. Haz commit y espera GitHub Pages.
5. Abre en Chrome normal por HTTPS, pulsa Ctrl+Shift+R. En DevTools > Application > Service workers usa Update si continúa el SW antiguo.
6. Comprueba Console: ya no debe aparecer el error de `chrome-extension` al almacenar en caché.
7. Usa **Instalar**. Si Chrome no emite `beforeinstallprompt`, prueba Menú > Cast, save, and share > Install page as app. iOS: Safari > Compartir > Agregar a inicio.

## Datos
La base sigue en IndexedDB. No pulses **Clear site data** ni borres IndexedDB. No hay sincronización entre equipos.

## Alcance de la verificación
Sintaxis JavaScript, JSON, iconos y estructura ZIP revisados. La instalación efectiva depende del navegador y de la publicación; no se ha probado en Chrome real.
