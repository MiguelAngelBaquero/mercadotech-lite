# MercadoTech

Tienda web de tecnología: catálogo, detalle de producto, carrito, compra (solo
registra el pedido y descuenta stock, no cobra), registro e inicio de sesión, y
una página para cargar productos. Precios en soles (PEN).

Next.js 16 + TypeScript + Tailwind CSS 4. Los datos se guardan en SQLite usando
el módulo `node:sqlite` que ya trae Node: no hay que instalar nada aparte ni
usar servicios en la nube.

## Requisitos

- Node.js 22.13 o superior (probado con 24.13).

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:3000. La primera vez se crea `data/mercadotech.db` con
12 productos de ejemplo.

Para la demo conviene la versión optimizada:

```bash
npm run build
npm run start
```

Para verla desde un celular en la misma red wifi, abre la dirección "Network"
que muestra la consola (por ejemplo `http://192.168.x.x:3000`).

## Volver a los datos de ejemplo

Con la app detenida:

```bash
npm run db:reset
```

Borra la base (usuarios, pedidos y productos cargados). Se vuelve a crear con
los 12 productos al arrancar.

## Páginas

| Ruta | Qué hace |
|---|---|
| `/` | Portada con categorías y destacados |
| `/productos` | Catálogo con búsqueda y filtro por categoría |
| `/productos/[slug]` | Detalle del producto y botón para agregar al carrito |
| `/carrito` | Carrito y confirmación del pedido (pide iniciar sesión) |
| `/ingresar`, `/registro` | Inicio de sesión y registro |
| `/pedidos` | Pedidos del usuario y detalle de cada uno |
| `/admin` | Formulario para cargar productos e inventario |

## Cómo funciona

- **Carrito:** vive en el navegador (`localStorage`). Al confirmar, el servidor
  vuelve a leer precios y stock de la base. No confía en lo que manda el
  navegador.
- **Compra:** una sola transacción registra el pedido y descuenta el stock. Si
  algún producto no alcanza, no se guarda nada y se muestra el motivo.
- **Sesiones:** cookie `httpOnly` con un token aleatorio. La base solo guarda su
  hash. Las contraseñas se guardan con `scrypt` y sal aleatoria.
- **Código:** acceso a datos en `src/lib/`, Server Actions en
  `src/app/actions.ts`, esquema y productos de ejemplo en `src/lib/db.ts` y
  `src/lib/seed.ts`.

## Pendiente antes de producción

- **Permisos:** cualquier usuario con sesión puede entrar a `/admin` y cargar
  productos. Para la demo está bien, pero hay que agregar un rol de
  administrador antes de abrir la tienda al público.
- No hay edición ni borrado de productos, ni gestión de estados del pedido.
- Las imágenes se cargan por URL. Si la URL queda vacía, se muestra una
  ilustración según la categoría.
- Los textos de envío, garantía y cambios son de ejemplo: hay que ajustarlos a
  las políticas reales de la tienda.
