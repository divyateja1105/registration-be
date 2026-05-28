const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
  student: String,
  company: String,
  package: String,
  role: String,
  date: String
});

module.exports = mongoose.model('Placement', placementSchema);
