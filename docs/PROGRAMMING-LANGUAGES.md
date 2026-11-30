# lenguajes y herramientas de desarrollo

El repositorio contiene código real en varios lenguajes. Cada archivo tiene una función concreta:

| Lenguaje | Archivo | Uso |
|---|---|---|
| HTML | `index.html` | Estructura de la aplicación |
| CSS | `assets/css/` | Estilos y diseño adaptable |
| JavaScript | `assets/js/` | Funcionalidad del navegador |
| Python | `tools/audit_repository.py` | Auditoría estática de archivos, ideas y módulos |
| TypeScript | `types/project.ts` | Contratos de datos y validadores tipados |
| SQL | `database/schema.sql` | Esquema SQLite opcional para exportaciones |

## ejecutar la auditoría Python

Requiere Python 3.10 o posterior y no necesita paquetes externos:

```bash
python tools/audit_repository.py
```

La auditoría es de solo lectura. Comprueba el total de tarjetas, numeración, títulos, botones, inventario de funcionalidades, glosario, referencias de scripts y caché offline.

## TypeScript

`types/project.ts` define los tipos de las tarjetas, las herramientas, las tareas, los cuadernos, los marcadores y los respaldos. Incluye validadores reutilizables. Es un contrato de desarrollo; el navegador no necesita compilarlo para ejecutar la versión estática.

## SQL

`database/schema.sql` define tablas e índices para una posible exportación a SQLite. No crea un servidor, no conecta el sitio a una base de datos y no modifica los datos del navegador.

## estadísticas de lenguajes de GitHub

GitHub calcula automáticamente la barra de lenguajes a partir de los archivos reconocidos por Linguist y puede tardar un poco en actualizarla después de los commits. No se fuerzan porcentajes ni se etiquetan archivos con lenguajes falsos.
