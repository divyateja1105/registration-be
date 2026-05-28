const express = require('express');
const router = express.Router();
const Company = require('../models/company');

router.post('/', async (req, res) => {
  try {
    const company = new Company(req.body);
    await company.save();
    res.status(201).json({ message: 'Company registered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
