import express from "express";
import Task from "../models/Task.js";
const router = express.Router();

// Add a new task
router.post("/", async (req, res) => {
  try {
    const { title, reminder, fcmToken } = req.body;
    const newTask = new Task({
      title,
      reminder,
      completed: false,
      fcmToken,
    });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: "Error creating task" });
  }
});

// Get all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Toggle complete
router.put("/:id/toggle", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

export default router;
