const { sendNotification } = require("./services/firebase");

// Replace with a real device FCM token later
const testToken = "your_fcm_device_token_here";

sendNotification(testToken, {
  notification: {
    title: "Firebase Setup Successful 🎉",
    body: "Your Node.js backend is now connected to Firebase!"
  }
});
