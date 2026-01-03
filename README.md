## Ecommerce Next.js

Stack listo con App Router + TypeScript, Tailwind, componentes estilo shadcn y Prisma (SQLite) para catálogo y carrito persistente.

### Requisitos
- Node 20+
- npm

### Setup rápido
1. Copia variables de entorno: `cp .env.example .env`
2. Instala dependencias: `npm install`
3. Sincroniza la base de datos: `npx prisma db push` (genera `prisma/dev.db`)
4. Levanta el entorno: `npm run dev`

El catálogo se autoseedea al primer request. Prisma Client se genera con el paso 3.

### Scripts
- `npm run dev`: entorno local en http://localhost:3000
- `npm run build`: build productivo
- `npm run start`: inicia el build
- `npm run lint`: lint del proyecto
- `npm run prisma:generate`: genera Prisma Client
- `npm run db:push`: sincroniza el esquema a la base de datos local

### API disponible
- `GET /api/products`: lista de productos
- `GET /api/products/[slug]`: detalle por slug
- `GET /api/cart`: carrito actual con items
- `POST /api/cart`: `{ productId, variantId?, quantity }` agrega al carrito
- `PATCH /api/cart`: `{ itemId, quantity }` actualiza cantidad
- `DELETE /api/cart`: `{ itemId }` elimina un item

### Arquitectura por módulos (`src/modules`)
- `catalog`: componentes y servicios de productos
- `cart`: lógica de carrito, acciones y API
- `checkout`: punto de entrada al flujo de pago
- `orders`, `users`, `admin`: módulos listos para extender
- `shared`: UI base, layout y utilidades (Prisma, helpers)

### Notas
- Imágenes remotas permiten Unsplash (config en `next.config.ts`).
- El carrito usa cookie `ecommerce_cart_token` y persiste en Prisma.
- Datos de ejemplo en `src/modules/catalog/lib/seed-data.ts`.
