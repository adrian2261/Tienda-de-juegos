# Tienda de juegos

Proyecto académico de una tienda gamer. Incluye un catálogo de accesorios, estilos personalizados y una ventana modal para consultar el producto seleccionado.

## Instalación
```bash
npm install
```
Para `node-sass@9` se recomienda Node.js 16 o 18.

## Ejecutar en local
```bash
npm run dev
```

## Compilar estilos Sass
```bash
npm run scss
```

## Preparar versión de distribución
```bash
npm run build
```
El comando compila Sass y genera la carpeta `distri/` con los archivos necesarios para publicar el sitio.

## Elementos incluidos
- Diseño adaptable con Bootstrap.
- Catálogo de productos y ventana modal.
- Registro en consola de los cuatro eventos del ciclo de vida del modal.
- Los botones de detalle se deshabilitan mientras el modal está abierto y se restauran al cerrarlo.
- Variables Sass `$amarillo`, `$rojo` y `$verde`.
- Mixin Sass con margen, padding, fondo y color.

Bootstrap, jQuery y Popper se cargan desde CDN, por lo que se necesita conexión a internet para esos recursos.
