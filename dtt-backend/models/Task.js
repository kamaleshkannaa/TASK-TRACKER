import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: String,
  reminder: Date,
  completed: Boolean,
  fcmToken: String, // store device token for notifications
});

export default mongoose.model("Task", TaskSchema);
