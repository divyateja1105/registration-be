const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: String,
  location: String,
  email: String,
  industry: String,
  contactPerson: String,
  contactPhone: String
});

module.exports = mongoose.model('Company', companySchema);
