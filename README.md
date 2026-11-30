# TEST-CHATGPT · laboratorio AfterStore

Repositorio de pruebas y experimentación basado en la interfaz demostrativa de AfterStore. Este proyecto tiene su propio código y evolución; **no es el repositorio de producción AfterStore**.

- **repositorio:** https://github.com/NotLuxiano0404/TEST-CHATGPT
- **rama principal:** `main`
- **entrada del sitio:** `index.html`
- **tecnologías:** HTML, CSS y JavaScript sin framework ni compilación.

## qué contiene

### interfaz y catálogo
- navegación adaptable, menú, portada y paneles informativos.
- catálogo demostrativo con búsqueda, filtros y fichas de referencia.
- favoritos, elementos recientes y copias locales de favoritos.
- paneles de preguntas frecuentes, novedades e información oficial.
- herramientas de accesibilidad: tamaño de texto, contraste y reducción de movimiento.

### laboratorio de ideas
- 300 propuestas numeradas, almacenadas en `data/ideas.json` y renderizadas con JavaScript.
- buscador y filtros por categoría.
- guardado local de ideas, exportación y limpieza de la lista.
- cada tarjeta tiene su propio control para guardar la propuesta.

### veinte herramientas adicionales
1. paleta de comandos (`Ctrl/⌘ + K`).
2. notas rápidas con guardado local y exportación TXT.
3. comparador de paquetes de referencia.
4. barra de progreso de lectura.
5. botón para volver al inicio.
6. contador de racha de visitas.
7. ayuda de atajos de teclado (`?`).
8. avisos accesibles.
9. resumen local de actividad.
10. soporte PWA y página de respaldo sin conexión.
11. tablero de tareas local.
12. cuadernos múltiples con exportación TXT.
13. temas visuales para herramientas.
14. historial de búsquedas.
15. marcadores de lectura.
16. temporizador de concentración.
17. descubrimiento aleatorio de fichas.
18. glosario consultable.
19. panel de métricas locales.
20. respaldo e importación de herramientas.

## refactor y utilidades

- 100 ideas nuevas (201–300), sin tarjetas escritas directamente en HTML.
- estilos principales separados en `assets/css/site.css`.
- 50 módulos JavaScript de utilidades y un índice común: `window.TestChatGPTToolkit`.
- el service worker v3 precarga los recursos nuevos.

## estructura

```text
.
├── index.html
├── assets/css/site.css
├── assets/js/ideas-lab.js
├── assets/js/toolkit/ (50 módulos + índice)
├── data/ideas.json
├── README.md
├── VERSIONS
├── manifest.webmanifest
├── service-worker.js
├── offline.html
├── assets/
│   ├── css/
│   │   ├── extra-features.css
│   │   └── feature-pack-02.css
│   ├── icons/
│   │   └── app-icon.svg
│   ├── images/
│   │   └── README.md
│   └── js/
│       ├── extra-features.js
│       └── feature-pack-02.js
├── data/
│   ├── features.json
│   └── glossary.json
├── tools/
│   └── audit_repository.py
├── types/
│   └── project.ts
├── database/
│   └── schema.sql
└── docs/
    ├── NEW-FEATURES.md
    ├── FEATURE-PACK-02.md
    └── PROGRAMMING-LANGUAGES.md
```

## lenguajes de desarrollo

El proyecto contiene HTML, CSS, JavaScript, Python, TypeScript y SQL. Python valida la estructura del repositorio, TypeScript define contratos y validadores de datos, y SQL documenta un esquema opcional de exportación SQLite. Consulta [la guía de lenguajes](./docs/PROGRAMMING-LANGUAGES.md).

## cómo funciona

No hay instalación de dependencias ni paso de compilación. Abre `index.html` mediante un servidor estático para probar todas las funciones. Para probar el service worker y la instalación PWA, utiliza HTTPS o localhost; abrir el archivo directamente con `file://` no habilita esas funciones.

El archivo principal carga los estilos y el módulo JavaScript adicionales. El manifiesto describe la instalación; el service worker almacena recursos de la aplicación para visitas posteriores y ofrece `offline.html` como alternativa de navegación cuando no hay conexión.

## datos y privacidad

Las funciones nuevas no necesitan una cuenta ni un servidor propio. Los datos de notas, comparaciones, racha y actividad se guardan en el almacenamiento local del navegador. Los favoritos e ideas guardadas también permanecen en el dispositivo. Borrar los datos del navegador puede eliminar esos registros; exporta una copia cuando quieras conservarlos.

El formulario de sugerencias existente utiliza EmailJS como servicio externo. No escribas contraseñas, datos financieros ni información personal sensible en formularios o notas compartidas.

## alcance del catálogo

Las cantidades de Robux son elementos demostrativos e informativos. No representan ofertas, precios ni disponibilidad, y el sitio no procesa pagos ni proporciona un checkout. Cualquier producto de terceros debe consultarse mediante los canales oficiales y autorizados de la plataforma correspondiente.

## documentación

- [documentación de las primeras diez funciones](./docs/NEW-FEATURES.md)
- [documentación del segundo paquete](./docs/FEATURE-PACK-02.md)
- [lenguajes y herramientas de desarrollo](./docs/PROGRAMMING-LANGUAGES.md)
- [inventario de funciones en JSON](./data/features.json)
- [descripción de los recursos gráficos](./assets/images/README.md)
- [historial de cambios de este repositorio](./VERSIONS)

## mantenimiento

- conserva las rutas de los recursos al mover archivos.
- actualiza `data/features.json` y la documentación cuando incorpores funciones.
- al cambiar recursos esenciales, actualiza la lista `CORE` y la versión de caché de `service-worker.js`.
- prueba el sitio en móvil y escritorio, además de comprobar teclado, lectores de pantalla y modo sin conexión.
- mantén secretos y claves privadas fuera del repositorio y del JavaScript del navegador.
