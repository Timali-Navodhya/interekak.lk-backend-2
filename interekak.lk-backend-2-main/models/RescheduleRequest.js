// models/RescheduleRequest.js
const mongoose = require('mongoose');

const RescheduleRequestSchema = new mongoose.Schema({
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true
  },
  companyName: {
    type: String, // Store name for easy admin view
    required: true
  },
  originalDates: {
    type: String,
    required: true
  },
  originalTimes: {
    type: String,
    required: true
  },
  newDates: { // The dates/times the company is proposing
    type: String,
    required: true
  },
  newTimes: {
    type: String,
    required: true
  },
  reason: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'handled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('RescheduleRequest', RescheduleRequestSchema);