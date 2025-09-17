const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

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