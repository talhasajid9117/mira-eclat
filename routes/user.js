const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

router.get('/', (req, res) => {
  res.render('user/home', { user: req.session.userName || null });
});

router.get('/register', (req, res) => res.render('user/register'));

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed });
    res.redirect('/login');
  } catch (err) {
    res.send('Email already exists. <a href="/register">Go back</a>');
  }
});

router.get('/login', (req, res) => res.render('user/login'));

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.send('User not found. <a href="/login">Go back</a>');
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send('Wrong password. <a href="/login">Go back</a>');
  req.session.userId = user._id;
  req.session.userName = user.name;
  req.session.userRole = user.role;
  if (user.role === 'admin') res.redirect('/admin/dashboard');
  else res.redirect('/products');
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;