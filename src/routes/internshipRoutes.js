const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');

router.post('/', async (req, res) => {
  try {
    const internship = new Internship(req.body);
    await internship.save();
    res.status(201).json({ message: 'Internship registered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
