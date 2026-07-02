const express = require('express');
const router = express.Router();
const Donor = require('../models/Donor');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { bloodGroup, city, available } = req.query;
    const filter = {};
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = new RegExp(city, 'i');
    if (available === 'true') filter.isAvailable = true;

    const donors = await Donor.find(filter).populate('user', 'name email');
    res.json(donors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const donor = await Donor.findOne({ user: req.user._id });
    if (!donor) return res.status(404).json({ message: 'No donor profile found' });
    res.json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const exists = await Donor.findOne({ user: req.user._id });
    if (exists) return res.status(400).json({ message: 'Donor profile already exists' });

    const donor = await Donor.create({ ...req.body, user: req.user._id });
    res.status(201).json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/', protect, async (req, res) => {
  try {
    const donor = await Donor.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true }
    );
    if (!donor) return res.status(404).json({ message: 'Donor profile not found' });
    res.json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/availability', protect, async (req, res) => {
  try {
    const donor = await Donor.findOneAndUpdate(
      { user: req.user._id },
      { isAvailable: req.body.isAvailable },
      { new: true }
    );
    if (!donor) return res.status(404).json({ message: 'Donor profile not found' });
    res.json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
