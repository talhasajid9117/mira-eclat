const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { isLoggedIn } = require('../middleware/auth');

router.post('/place', isLoggedIn, async (req, res) => {
  const { productId, quantity, address } = req.body;
  const product = await Product.findById(productId);
  await Order.create({
    user: req.session.userId,
    items: [{ product: productId, quantity, price: product.price }],
    totalAmount: product.price * quantity,
    address
  });
  res.redirect('/orders/my-orders');
});

router.get('/my-orders', isLoggedIn, async (req, res) => {
  const orders = await Order.find({ user: req.session.userId }).populate('items.product');
  res.render('user/my-orders', { orders, user: req.session.userName });
});

module.exports = router;