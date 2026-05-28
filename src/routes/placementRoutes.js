const express = require('express');
const router = express.Router();
const Placement = require('../models/Placement');

router.post('/', async (req, res) => {
  try {
    const placement = new Placement(req.body);
    await placement.save();
    res.status(201).json({ message: 'Placement registered' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
