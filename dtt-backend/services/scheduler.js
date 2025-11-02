// dtt-backend/services/scheduler.js
import cron from "node-cron";
import Task from "../models/Task.js";
import { sendNotification } from "./firebase.js";

cron.schedule("* * * * *", async () => {
  const now = new Date();
  const tasks = await Task.find({ reminder: { $ne: null }, completed: false });

  for (const task of tasks) {
    const reminderTime = new Date(task.reminder);
    if (
      reminderTime.getHours() === now.getHours() &&
      reminderTime.getMinutes() === now.getMinutes()
    ) {
      console.log("🔔 Reminder for:", task.title);
      if (task.fcmToken) {
        await sendNotification(
          task.fcmToken,
          "Task Reminder",
          `⏰ ${task.title} is due!`
        );
      }
    }
  }
});
