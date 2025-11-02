const mongoose = require('mongoose');

const timeEntrySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  startTime: Date,
  endTime: Date,
  durationSeconds: Number
}, { timestamps: true });

module.exports = mongoose.model('TimeEntry', timeEntrySchema);
