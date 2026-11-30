const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const { protect, admin } = require('../middleware/authMiddleware');

// 1. Saari services dekhne ke liye (Public)
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({});
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Services load karne mein masla aaya' });
  }
});

// 2. Nayi service add karne ke liye (Sirf Admin ke liye)
router.post('/', protect, admin, async (req, res) => {
  try {
    const { name, category, price, description, image } = req.body;

    const service = new Service({
      name,
      category,
      price,
      description,
     image: image || 'https://placehold.co',// Agar image link na dein to default lag jayegi
    });

    const createdService = await service.save();
    res.status(201).json(createdService);
  } catch (error) {
    res.status(400).json({ message: 'Service add nahi ho saki', error: error.message });
  }
});

module.exports = router;
