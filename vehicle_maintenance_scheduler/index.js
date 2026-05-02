const Log = require("../logging_middleware/logger");

function scheduleService(vehicle) {
  try {
    console.log(`Scheduling service for ${vehicle}`);

    Log("backend", "info", "handler", `Service scheduled for ${vehicle}`);
  } catch (err) {
    Log("backend", "error", "handler", err.message);
  }
}

// Test calls
scheduleService("Car");
scheduleService("Bike");
scheduleService("Truck");