<<<<<<< HEAD
=======
// backend/routes/auth.js
>>>>>>> 96d1457 (actualizacion funacionamiento base dadtos y botones)
const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
<<<<<<< HEAD
require('dotenv').config();

// Registro 
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password_hash) return res.status(400).json({ error: 'Missing fields' });

    const [rows] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (rows.length) return res.status(400).json({ error: 'Email already registered' });

    const saltRounds = 10;
    const hash = await bcrypt.hash(password, saltRounds);

    const [result] = await pool.query('INSERT INTO users (name, email, password_hash, phone) VALUES (?, ?, ?, ?)', [name, email, hash, phone]);
    const userId = result.insertId;
    const token = jwt.sign({ id: userId, email, is_admin: 0 }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ ok: true, token, user: { id: userId, name, email, is_admin: 0 } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

  if (rows.length === 0) return res.status(400).json({ error: "Usuario no encontrado" });

  const user = rows[0];
  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) return res.status(400).json({ error: "Contraseña incorrecta" });

  const token = jwt.sign({ id: user.id, is_admin: user.is_admin }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, is_admin: user.is_admin } });
});


module.exports = router;
=======

async function ensureCartForUser(userId) {
  const [rows] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [userId]);
  if (rows.length === 0) {
    await pool.query('INSERT INTO carts (user_id, created_at) VALUES (?, NOW())', [userId]);
  }
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Faltan campos (name, email, password)' });
    }

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) {
      return res.status(400).json({ error: 'Email ya registrado' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, phone, password_hash, is_admin, created_at) VALUES (?, ?, ?, ?, 0, NOW())',
      [name, email, phone || null, password_hash]
    );

    const userId = result.insertId;
    await ensureCartForUser(userId);

    const token = jwt.sign({ id: userId, is_admin: 0 }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ ok: true, token, user: { id: userId, name, email, phone: phone || null, is_admin: 0 } });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Faltan campos (email, password)' });
    }

    const [rows] = await pool.query('SELECT id, name, email, phone, is_admin, password_hash FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(400).json({ error: 'Usuario no encontrado' });

    const user = rows[0];
    if (!user.password_hash) {
      return res.status(500).json({ error: 'Usuario sin password_hash en BD' });
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(400).json({ error: 'Contraseña incorrecta' });

    await ensureCartForUser(user.id);

    const token = jwt.sign({ id: user.id, is_admin: user.is_admin }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({
      ok: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone, is_admin: user.is_admin }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;

>>>>>>> 96d1457 (actualizacion funacionamiento base dadtos y botones)
