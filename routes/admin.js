const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const { isLoggedIn, isAdmin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: 'public/uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/dashboard', isLoggedIn, isAdmin, async (req, res) => {
  const products = await Product.find();
  const orders = await Order.find().populate('user');
  const users = await User.find();
  res.render('admin/dashboard', { products, orders, users });
});

router.get('/products/new', isLoggedIn, isAdmin, (req, res) => {
  res.render('admin/product-form', { product: null });
});

router.post('/products', isLoggedIn, isAdmin, upload.single('image'), async (req, res) => {
  const { name, description, price, category, stock } = req.body;
  await Product.create({ name, description, price, category, stock, image: req.file?.filename });
  res.redirect('/admin/dashboard');
});

router.get('/products/:id/edit', isLoggedIn, isAdmin, async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('admin/product-form', { product });
});

router.put('/products/:id', isLoggedIn, isAdmin, upload.single('image'), async (req, res) => {
  const { name, description, price, category, stock } = req.body;
  const update = { name, description, price, category, stock };
  if (req.file) update.image = req.file.filename;
  await Product.findByIdAndUpdate(req.params.id, update);
  res.redirect('/admin/dashboard');
});

router.delete('/products/:id', isLoggedIn, isAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/admin/dashboard');
});

router.put('/orders/:id', isLoggedIn, isAdmin, async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, { status: req.body.status });
  res.redirect('/admin/dashboard');
});

module.exports = router;