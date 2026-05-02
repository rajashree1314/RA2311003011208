# Notification System Design

## 1. Overview
This system is designed to send notifications to users and log all activities using a centralized logging service.

---

## 2. Components

### 1. Notification Service
- Sends notifications to users
- Example: user1, user2, admin
- Logs success and failure events

### 2. Vehicle Maintenance Scheduler
- Schedules service for vehicles
- Example: Car, Bike, Truck
- Logs scheduling events

### 3. Logging Middleware
- Centralized logging system
- Sends logs to external API
- Uses Bearer Token authentication

---

## 3. Architecture Flow

User Action → Service (Notification / Scheduler) → Logging Middleware → External Logging API

---

## 4. Logging Levels

- info → Normal operations
- error → Failures

---

## 5. Log Format

{
  "stack": "backend",
  "level": "info",
  "package": "handler",
  "message": "Service scheduled for Car"
}

---

## 6. Features

- Centralized logging
- Reusable logging function
- Error handling with try-catch
- External API integration

---

## 7. Advantages

- Easy debugging
- Scalable design
- Code reusability
- Clean separation of concerns

---

## 8. Future Improvements

- Add database logging
- Add retry mechanism
- Add queue system (Kafka/RabbitMQ)
- Add real notification service (Email/SMS)

---

## 9. Conclusion

The system successfully demonstrates a modular backend design with centralized logging, making it scalable and maintainable.