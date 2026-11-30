# nuevas funcionalidades de TEST-CHATGPT

Estas funciones están implementadas en archivos separados y se cargan desde `index.html`.

## diez funciones

1. **paleta de comandos:** abre con `ctrl/⌘ + k` y permite saltar a las secciones y herramientas.
2. **notas rápidas:** bloc local con guardado automático y exportación a texto.
3. **comparador de paquetes:** permite seleccionar entre dos y cuatro cantidades de referencia y verlas juntas.
4. **progreso de lectura:** barra superior que indica cuánto se ha recorrido de la página.
5. **volver arriba:** control flotante para regresar al inicio.
6. **racha de visitas:** cuenta días consecutivos y visitas en este navegador.
7. **ayuda de atajos:** abre con `?`; incluye los atajos disponibles.
8. **avisos accesibles:** mensajes breves con región viva para lectores de pantalla.
9. **actividad local:** muestra el contador de aperturas y la fecha del último registro.
10. **modo sin conexión:** manifiesto PWA, service worker y página de respaldo.

## archivos

- `assets/js/extra-features.js`: lógica de las funciones.
- `assets/css/extra-features.css`: estilos.
- `service-worker.js`: caché y respuesta sin conexión.
- `manifest.webmanifest`: metadatos de instalación.
- `offline.html`: página alternativa.
- `assets/icons/app-icon.svg`: icono PWA.
- `data/features.json`: inventario de funciones.
- `docs/NEW-FEATURES.md`: documentación.

## privacidad y límites

Las notas, comparaciones, rachas y actividad se guardan en el almacenamiento local del navegador. No se envían a un servidor. El modo sin conexión requiere que el sitio se haya abierto al menos una vez con conexión y que el navegador permita service workers (HTTPS o localhost). En la primera visita, la instalación de la caché puede tardar unos segundos.
