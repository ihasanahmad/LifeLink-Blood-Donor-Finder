const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recipientName: { type: String, required: true },
  bloodGroup: {
    type: String,
    required: true,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  city: { type: String, required: true },
  hospital: { type: String, required: true },
  contactNumber: { type: String, required: true },
  requestStatus: { type: String, enum: ['pending', 'fulfilled', 'rejected'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);
