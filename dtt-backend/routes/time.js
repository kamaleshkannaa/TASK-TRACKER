const express = require('express');
const TimeEntry = require('../models/TimeEntry');
const auth = require('../middlewares/auth');
const router = express.Router();

router.post('/start', auth, async (req, res) => {
  const entry = new TimeEntry({
    userId: req.user.id,
    taskId: req.body.taskId,
    startTime: new Date()
  });
  await entry.save();
  res.json(entry);
});

router.post('/stop', auth, async (req, res) => {
  const { taskId, entryId } = req.body;
  const entry = await TimeEntry.findById(entryId);
  entry.endTime = new Date();
  entry.durationSeconds = (entry.endTime - entry.startTime) / 1000;
  await entry.save();
  res.json(entry);
});

module.exports = router;
