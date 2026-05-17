const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { isLoggedIn } = require('../middleware/auth');

// View cart
router.get('/', isLoggedIn, async (req, res) => {
  let cart = await Cart.findOne({ user: req.session.userId }).populate('items.product');
  res.render('user/cart', { cart, user: req.session.userName });
});

// Add to cart
router.post('/add', isLoggedIn, async (req, res) => {
  const { productId } = req.body;
  let cart = await Cart.findOne({ user: req.session.userId });
  if (!cart) {
    cart = new Cart({ user: req.session.userId, items: [] });
  }
  const existing = cart.items.find(i => i.product.toString() === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.items.push({ product: productId, quantity: 1 });
  }
  await cart.save();
  res.redirect('/cart');
});

// Remove from cart
router.post('/remove', isLoggedIn, async (req, res) => {
  const { productId } = req.body;
  let cart = await Cart.findOne({ user: req.session.userId });
  cart.items = cart.items.filter(i => i.product.toString() !== productId);
  await cart.save();
  res.redirect('/cart');
});

// Update quantity
router.post('/update', isLoggedIn, async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.session.userId });
  const item = cart.items.find(i => i.product.toString() === productId);
  if (item) item.quantity = parseInt(quantity);
  await cart.save();
  res.redirect('/cart');
});

module.exports = router;