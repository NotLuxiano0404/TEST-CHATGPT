# recursos gráficos de TEST-CHATGPT

esta carpeta conserva los recursos visuales heredados de la interfaz demostrativa. los archivos de imagen se mantienen con sus nombres y bytes originales para no romper referencias existentes ni alterar logotipos o fotografías.

## inventario

| archivo | formato | uso |
| --- | --- | --- |
| `afterstorelogo1.png` | png | identidad visual de afterstore en cabecera, portada y pantalla de carga. |
| `robloxlogo1.png` | png | identificador visual de la categoría roblox. |
| `robuxlogo1.png` | png | icono de las tarjetas de cantidades demostrativas. |
| `robloxbackground1.jpeg` | jpeg | imagen de fondo de la tarjeta de categoría roblox. |
| ` afterstorebackground1.jpeg` | jpeg | fondo fotográfico de portada y catálogo; conserva un espacio inicial en el nombre. |

## rutas

utiliza rutas relativas a la raíz del repositorio. ejemplos:

```html
<img src="assets/images/afterstorelogo1.png" alt="logo de afterstore">
<img src="assets/images/robloxlogo1.png" alt="roblox">
<img src="assets/images/robuxlogo1.png" alt="">
```

la imagen decorativa que tiene un espacio inicial se referencia como `assets/images/%20afterstorebackground1.jpeg` cuando se utiliza en una url.

## criterios de mantenimiento

- no renombres los archivos existentes sin actualizar todas sus referencias.
- utiliza texto alternativo descriptivo cuando la imagen comunique información; para decoración, usa `alt=""`.
- comprime imágenes nuevas antes de agregarlas y elige png cuando necesites transparencia.
- conserva una copia original antes de realizar una edición visual.
- no sustituyas logotipos de marcas por versiones inventadas ni sugieras afiliaciones que no existan.
- las imágenes existentes son recursos estáticos; las funciones PWA utilizan aparte el icono vectorial `assets/icons/app-icon.svg`.

## relación con las nuevas funciones

el módulo de funciones adicionales no modifica estos recursos. el icono de instalación está separado en `assets/icons/`, los estilos viven en `assets/css/` y la lógica en `assets/js/`.
