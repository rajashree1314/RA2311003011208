const Log = require("../logging_middleware/logger");

function sendNotification(user) {
  try {
    console.log(`Sending notification to ${user}`);

    Log("backend", "info", "handler", `Notification sent to ${user}`);
  } catch (err) {
    Log("backend", "error", "handler", err.message);
  }
}

sendNotification("user1");
sendNotification("user2");
sendNotification("admin");