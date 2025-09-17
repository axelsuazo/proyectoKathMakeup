const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken } = require('../middleware/auth');


router.get('/', verifyToken, async (req, res) => {
  try{
    const userId = req.user.id;
    const [rows] = await pool.query(`
      SELECT ci.id, ci.product_id, p.name, p.price, ci.quantity
      FROM cart_items ci
      JOIN carts c ON ci.cart_id = c.id
      JOIN products p ON ci.product_id = p.id
      WHERE c.user_id = ?
    `, [userId]);
    res.json(rows);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});


router.post('/add', verifyToken, async (req, res) => {
  try{
    const userId = req.user.id;
    const { product_id, quantity } = req.body;
   
    const [carts] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [userId]);
    let cartId;
    if(carts.length === 0){
      const [r] = await pool.query('INSERT INTO carts (user_id) VALUES (?)', [userId]);
      cartId = r.insertId;
    } else cartId = carts[0].id;

    
    const [items] = await pool.query('SELECT id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ?', [cartId, product_id]);
    if(items.length){
      const newQty = items[0].quantity + Number(quantity);
      await pool.query('UPDATE cart_items SET quantity = ? WHERE id = ?', [newQty, items[0].id]);
    } else {
      await pool.query('INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?,?,?)', [cartId, product_id, quantity]);
    }
    res.json({ok:true});
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});


router.post('/remove', verifyToken, async (req, res) => {
  try{
    const userId = req.user.id;
    const { product_id } = req.body;
    const [carts] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [userId]);
    if(!carts.length) return res.status(400).json({error:'No cart'});
    const cartId = carts[0].id;
    await pool.query('DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?', [cartId, product_id]);
    res.json({ok:true});
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

module.exports = router;
