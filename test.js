const Log = require("./logging_middleware/logger");

Log("backend", "error", "handler", "invalid input");
Log("backend", "info", "service", "process started");
Log("backend", "fatal", "db", "db failed");