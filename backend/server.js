require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


const checkoutRouter = require('./routes/checkout');
const authRouter = require('./routes/auth');
const productsRouter = require('./routes/products');
const categoriesRouter = require('./routes/categories');
const cartRouter = require('./routes/cart');
const ordersRouter = require('./routes/orders');

app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/checkout', checkoutRouter);

app.get('/', (req, res) => {
  res.json({ok:true, message: 'Kath Makeup Backend running'});
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
