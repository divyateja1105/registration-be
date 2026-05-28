const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String,
  year: String,
  phone: String,
  address: String
});

module.exports = mongoose.model('Student', studentSchema);
