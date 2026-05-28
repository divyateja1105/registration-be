const express = require('express');
const router = express.Router();
const Admin = require('../models/admin');

router.post('/', async (req, res) => {
  try {
    const admin = new Admin(req.body);
    await admin.save();
    res.status(201).json({ message: 'Admin registered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
