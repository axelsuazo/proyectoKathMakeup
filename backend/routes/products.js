<<<<<<< HEAD
=======
// backend/routes/products.js
>>>>>>> 96d1457 (actualizacion funacionamiento base dadtos y botones)
const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

<<<<<<< HEAD
// Ruta para obtener todos los productos
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let q = `SELECT p.* , c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id`;
    const params = [];
    if (category) {
      q += ' WHERE c.name = ?';
      params.push(category);
    }
    const [rows] = await pool.query(q, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Ruta para obtener un solo producto
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await pool.query('SELECT p.* , c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Ruta para crear un producto
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.user.is_admin) return res.status(403).json({ error: 'Requires admin' });
    const { name, description, price, stock, category_id } = req.body;
    const image_path = req.file ? req.file.path.replace(/\\/g, '/') : null;
    const [result] = await pool.query('INSERT INTO products (name, description, price, stock, category_id, image) VALUES (?,?,?,?,?,?)', [name, description, price, stock, category_id || null, image_path]);
    res.json({ ok: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Ruta para actualizar un producto
router.put('/:id', verifyToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.user.is_admin) return res.status(403).json({ error: 'Requires admin' });
    const id = req.params.id;
    const { name, description, price, stock, category_id } = req.body;
    const image_path = req.file ? req.file.path.replace(/\\/g, '/') : null;
    await pool.query('UPDATE products SET name=?, description=?, price=?, stock=?, category_id=?, image=? WHERE id=?', [name, description, price, stock, category_id || null, image_path, id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Ruta para eliminar un producto
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    if (!req.user.is_admin) return res.status(403).json({ error: 'Requires admin' });
    const id = req.params.id;
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
=======
// Utilidad: asegurar números
const toNum = (v, d = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

// ---------- LISTAR PRODUCTOS ----------
/**
 * GET /api/products?category=NombreCategoria
 * Devuelve un array de productos. Normaliza:
 *  - price -> Number
 *  - stock -> Number
 *  - image -> image_url (alias)
 */
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;

    let sql = `
      SELECT 
        p.id,
        p.name,
        p.description,
        p.image AS image_url,
        CAST(p.price AS DOUBLE) AS price,
        p.stock,
        p.category_id,
        c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `;
    const params = [];

    if (category) {
      sql += ' WHERE c.name = ?';
      params.push(category);
    }

    const [rows] = await pool.query(sql, params);

    // Normaliza a Number para evitar .toFixed sobre strings
    const products = rows.map(r => ({
      ...r,
      price: toNum(r.price, 0),
      stock: toNum(r.stock, 0)
    }));

    // Mantengo el mismo formato (array) que tenías para no romper Home.tsx
    res.json(products);
  } catch (err) {
    console.error('GET /products error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- OBTENER UN PRODUCTO ----------
/**
 * GET /api/products/:id
 * Devuelve un objeto de producto. Normaliza price/stock a Number.
 * Nota: tu SingleProduct.tsx ya soporta {product} o el objeto directo.
 */
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const [rows] = await pool.query(
      `
      SELECT 
        p.id,
        p.name,
        p.description,
        p.image AS image_url,
        CAST(p.price AS DOUBLE) AS price,
        p.stock,
        p.category_id,
        c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `,
      [id]
    );

    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });

    const product = {
      ...rows[0],
      price: toNum(rows[0].price, 0),
      stock: toNum(rows[0].stock, 0)
    };

    // Puedes responder solo el objeto, tu SingleProduct lo soporta:
    // res.json(product);
    // O envolverlo (también lo soporta):
    res.json({ product });
  } catch (err) {
    console.error('GET /products/:id error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- CREAR PRODUCTO (ADMIN) ----------
/**
 * POST /api/products
 * Body (multipart/form-data si subes imagen):
 *  - name (req)
 *  - description
 *  - price (req)
 *  - stock
 *  - category_id
 *  - image (archivo)
 */
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.user?.is_admin) return res.status(403).json({ error: 'Requires admin' });

    const { name, description, price, stock, category_id } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ error: 'Faltan campos obligatorios (name, price)' });
    }

    const image_path = req.file ? req.file.path.replace(/\\/g, '/') : null;

    const priceNum = toNum(price, NaN);
    if (!Number.isFinite(priceNum)) {
      return res.status(400).json({ error: 'price inválido' });
    }

    const stockNum = stock === undefined ? 0 : toNum(stock, 0);

    const [result] = await pool.query(
      `INSERT INTO products (name, description, price, stock, category_id, image)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, description || null, priceNum, stockNum, category_id || null, image_path]
    );

    res.json({
      ok: true,
      id: result.insertId
    });
  } catch (err) {
    console.error('POST /products error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- ACTUALIZAR PRODUCTO (ADMIN) ----------
/**
 * PUT /api/products/:id
 * Acepta los mismos campos que POST. Si subes un nuevo archivo 'image'
 * actualizará la ruta; si no, mantiene la existente (si quieres mantener la anterior,
 * pásala desde el cliente o carga la actual primero).
 */
router.put('/:id', verifyToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.user?.is_admin) return res.status(403).json({ error: 'Requires admin' });

    const id = req.params.id;
    const { name, description, price, stock, category_id } = req.body;
    const image_path = req.file ? req.file.path.replace(/\\/g, '/') : null;

    // Cargamos actual para no pisar con null la imagen si no viene nueva
    const [prevRows] = await pool.query('SELECT image FROM products WHERE id = ?', [id]);
    if (prevRows.length === 0) return res.status(404).json({ error: 'Not found' });
    const prevImage = prevRows[0].image;

    const fields = {
      name,
      description: description ?? null,
      price: price !== undefined ? toNum(price, NaN) : undefined,
      stock: stock !== undefined ? toNum(stock, 0) : undefined,
      category_id: category_id ?? null,
      image: image_path !== null ? image_path : prevImage
    };

    if (fields.price !== undefined && !Number.isFinite(fields.price)) {
      return res.status(400).json({ error: 'price inválido' });
    }

    await pool.query(
      `UPDATE products 
         SET name = ?, 
             description = ?, 
             price = ?, 
             stock = ?, 
             category_id = ?, 
             image = ?
       WHERE id = ?`,
      [
        fields.name,
        fields.description,
        fields.price !== undefined ? fields.price : prevRows[0].price,
        fields.stock !== undefined ? fields.stock : prevRows[0].stock,
        fields.category_id,
        fields.image,
        id
      ]
    );

    res.json({ ok: true });
  } catch (err) {
    console.error('PUT /products/:id error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------- ELIMINAR PRODUCTO (ADMIN) ----------
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    if (!req.user?.is_admin) return res.status(403).json({ error: 'Requires admin' });
    const id = req.params.id;
    await pool.query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ ok: true });
  } catch (err) {
    console.error('DELETE /products/:id error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
>>>>>>> 96d1457 (actualizacion funacionamiento base dadtos y botones)
