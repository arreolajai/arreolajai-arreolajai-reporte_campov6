PROJECT CONTROL 360 V5.4 - PARCHE PWA

Este paquete corrige sw.js. No incluye index.html ni reemplaza la aplicación completa.

1. Haz respaldo JSON de tus datos.
2. En tu repositorio GitHub existente, reemplaza sw.js y manifest.webmanifest con estos archivos.
3. Conserva index.html y los tres iconos PNG existentes.
4. Haz commit y espera GitHub Pages.
5. Recarga con Ctrl+Shift+R. En Application > Service Workers usa Update si es necesario.
6. Comprueba que desaparezca el error chrome-extension de Console.
7. Prueba Instalar. La corrección del error no garantiza que Chrome ofrezca beforeinstallprompt.

No uses Clear site data ni borres IndexedDB.
