# Kath Makeup - Backend (Node.js + Express + MySQL)

Contenido:
- server.js: entry point
- db.js: MySQL connection (mysql2/promise)
- routes/: auth, products, cart, orders, categories
- middleware/auth.js: JWT auth middleware
- sql/schema.sql: SQL schema and sample data
- .env.example: copy to .env and configure

## Instrucciones rápidas (local)

1. Asegúrate de tener Node.js (v16+) y MySQL instalados.
2. Crear base de datos y tablas:
   - Edita `sql/schema.sql` si quieres cambiar algo.
   - En MySQL: `mysql -u root -p < sql/schema.sql`
   - O usa Workbench / phpMyAdmin para ejecutar el script `sql/schema.sql`.

3. Copia archivo de variables de entorno:
   ```bash
   cp .env.example .env
   # editar .env con tus credenciales
   ```

4. Instala dependencias:
   ```bash
   npm install
   ```

5. Ejecuta el servidor:
   ```bash
   npm start
   ```
   O en desarrollo con hot-reload:
   ```bash
   npm run dev
   ```

## Endpoints principales (resumen)
- POST /api/auth/register  {name,email,password} -> registra usuario (password encriptada)
- POST /api/auth/login     {email,password} -> devuelve JWT
- GET  /api/products       -> lista productos
- GET  /api/products/:id   -> producto por id
- POST /api/products       -> crear producto (admin)
- PUT  /api/products/:id   -> actualizar producto (admin)
- DELETE /api/products/:id -> eliminar producto (admin)
- GET  /api/categories     -> lista categorias
- Cart & Orders: rutas protegidas (requieren Authorization: Bearer <token>)

Lee el README para detalles de payloads y uso.
