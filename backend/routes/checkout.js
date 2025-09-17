const express = require('express');
const router = express.Router();
const pool = require('../db');
const { verifyToken } = require('../middleware/auth');


router.get('/', verifyToken, async (req, res) => {
  try{
    const userId = req.user.id;
    const [carts] = await pool.query('SELECT id FROM carts WHERE user_id = ?', [userId]);
    if(!carts.length) return res.status(400).json({error:'Cart empty'});
    const cartId = carts[0].id;
    const [items] = await pool.query(`
      SELECT p.name, p.price, ci.quantity
      FROM cart_items ci
      JOIN products p ON ci.product_id = p.id
      WHERE ci.cart_id = ?
    `, [cartId]);
    if(items.length === 0) return res.status(400).json({error:'Cart empty'});

    let total = 0;
    let lines = items.map(it => {
      total += it.price * it.quantity;
      return `${it.name} x ${it.quantity} = L.${(it.price * it.quantity).toFixed(2)}`;
    });
    const message = `Hola,%20quiero%20hacer%20un%20pedido%20de%20Kath%20Makeup.%0A%0A${encodeURIComponent(lines.join('%0A'))}%0A%0ATotal:%20L.${total.toFixed(2)}%0A%0APor%20favor%20confirmen%20disponibilidad%20y%20envio.`;
    // WhatsApp international number should be configured by frontend or env; for demo use blank so frontend can open url with number
    const waUrl = `https://api.whatsapp.com/send?text=${message}`;
    res.json({ok:true, waUrl});
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error'});
  }
});

module.exports = router;
