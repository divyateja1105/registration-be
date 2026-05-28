const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  phone: String,
  department: String
});

module.exports = mongoose.model('Admin', adminSchema);
