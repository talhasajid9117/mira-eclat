const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { isLoggedIn } = require('../middleware/auth');

router.get('/', isLoggedIn, async (req, res) => {
  const products = await Product.find();
  res.render('user/products', { products, user: req.session.userName });
});

router.get('/:id', isLoggedIn, async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('user/product-detail', { product, user: req.session.userName });
});

module.exports = router;