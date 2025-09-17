const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken } = require('../middleware/auth');


router.post('/', verifyToken, async (req, res) => {
  try{
    const userId = req.user.id;
    const { shipping_address } = req.body;

    // get decartas
    const [carts] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [userId]);
    if(!carts.length) return res.status(400).json({error:'Cart empty'});
    const cartId = carts[0].id;
    const [items] = await pool.query('SELECT ci.product_id, p.price, ci.quantity FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.cart_id = ?', [cartId]);
    if(items.length === 0) return res.status(400).json({error:'Cart empty'});

    // calcular total
    let total = 0;
    items.forEach(it => total += it.price * it.quantity);

    // crear orden
    const [r] = await pool.query('INSERT INTO orders (user_id, total, shipping_address, status) VALUES (?,?,?,?)', [userId, total, shipping_address || null, 'pending']);
    const orderId = r.insertId;

    // insertar orden
    const promises = items.map(it => pool.query('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?,?,?,?)', [orderId, it.product_id, it.quantity, it.price]));
    await Promise.all(promises);

    // eliminar 
    await pool.query('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);

    res.json({ok:true, orderId});
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});


router.get('/', verifyToken, async (req, res) => {
  try{
    const userId = req.user.id;
    const [orders] = await pool.query('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [userId]);
    res.json(orders);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

module.exports = router;
