const express = require('express');
const router = express.Router();
const BloodRequest = require('../models/BloodRequest');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const requests = await BloodRequest.find({ requestStatus: 'pending' })
      .sort({ createdAt: -1 })
      .populate('user', 'name');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const requests = await BloodRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const request = await BloodRequest.create({ ...req.body, user: req.user._id });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const request = await BloodRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    await request.deleteOne();
    res.json({ message: 'Request removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
