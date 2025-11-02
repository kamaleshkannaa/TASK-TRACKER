const mongoose = require('mongoose');

const timesheetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  summary: Object,
  totalSeconds: Number
}, { timestamps: true });

module.exports = mongoose.model('Timesheet', timesheetSchema);
