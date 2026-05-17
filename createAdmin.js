const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect('mongodb+srv://talhasajidd88_db_user:miraeclat1234@cluster0.55ebf33.mongodb.net/mira-eclat?retryWrites=true&w=majority')
  .then(async () => {
    const hashed = await bcrypt.hash('admin123', 10);
    await User.create({ name: 'Admin', email: 'admin@miraeclat.com', password: hashed, role: 'admin' });
    console.log('Admin created! Email: admin@miraeclat.com | Password: admin123');
    mongoose.disconnect();
  })
  .catch(err => {
    console.log('Error:', err);
    mongoose.disconnect();
  });