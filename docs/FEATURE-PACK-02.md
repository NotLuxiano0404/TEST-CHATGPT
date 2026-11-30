# segundo paquete: diez funcionalidades adicionales

Todas las funciones se cargan automáticamente desde `index.html`. La lógica, los estilos y los datos se mantienen en archivos independientes.

## funcionalidades

1. **tablero de tareas:** crea, completa y elimina tareas; se guardan localmente.
2. **cuadernos múltiples:** crea varios cuadernos, cambia entre ellos, edita y exporta cada uno como TXT.
3. **temas visuales:** cuatro acentos de color para los paneles adicionales, con preferencia persistente.
4. **historial de búsqueda:** conserva hasta veinte consultas recientes del buscador del catálogo y permite repetirlas.
5. **marcadores de lectura:** guarda posiciones de desplazamiento con nombre y permite volver a ellas.
6. **temporizador de concentración:** configura sesiones de 1 a 180 minutos, pausa, reanuda y reinicia.
7. **descubrimiento aleatorio:** selecciona una ficha de referencia al azar y la resalta en el catálogo.
8. **glosario consultable:** carga términos desde `data/glossary.json` y permite filtrarlos.
9. **panel de actividad:** reúne recuentos locales de ideas, tareas, cuadernos, búsquedas, visitas y favoritos.
10. **respaldo de herramientas:** exporta e importa datos de este segundo paquete mediante JSON validado.

## archivos nuevos

- `assets/js/feature-pack-02.js`: lógica de las diez funciones.
- `assets/css/feature-pack-02.css`: presentación de los paneles y controles.
- `data/glossary.json`: diccionario de términos del proyecto.
- `data/features.json`: inventario actualizado a veinte funciones.

## almacenamiento y privacidad

Las tareas, cuadernos, tema, historial y marcadores se guardan en `localStorage` del navegador. El temporizador funciona en la pestaña abierta y no promete continuar si se cierra. El glosario es un archivo estático. El panel de actividad solo lee datos locales existentes. El respaldo incluye exclusivamente las claves `test-chatgpt-v2-*`; no reemplaza ni modifica los favoritos o los respaldos del catálogo.

## límites

No se requiere cuenta ni servicio externo. Los datos locales pueden desaparecer si se borran los datos del navegador. Guarda una copia JSON o exporta tus cuadernos si quieres conservarlos.
