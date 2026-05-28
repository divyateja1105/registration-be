const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  title: String,
  duration: String,
  company: String,
  stipend: String,
  description: String
});

module.exports = mongoose.model('Internship', internshipSchema);
