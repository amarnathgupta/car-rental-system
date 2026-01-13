# 🚗 Car Rental System Backend

A RESTful backend API for a **Car Rental System** built using **Node.js**, **Express**, **PostgreSQL**, **Prisma ORM**, and **JWT-based authentication**.

This project implements user authentication, car management, and booking management with proper authorization, validation, and error handling.

---

## ✨ Features

- User Registration & Login using JWT
- Secure Password Hashing with bcrypt
- Car Management APIs
- Booking Management with Ownership Validation
- Authorization Middleware
- PostgreSQL Database with Prisma ORM
- Clean and Modular Project Structure
- Assignment-Compliant Error Handling

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **PostgreSQL**
- **Prisma ORM**
- **JWT (jsonwebtoken)**
- **bcrypt**
- **dotenv**

---

## 📁 Project Structure

```bash
src/
├── controllers/
│ ├── user.controller.js
│ ├── car.controller.js
│ └── booking.controller.js
├── routes/
│ ├── user.route.js
│ ├── car.route.js
│ └── booking.route.js
├── middlewares/
│ └── auth.middleware.js
├── utils/
│ └── response.util.js
├── config/
│ └── prisma.js
└── index.js

prisma/
├── schema.prisma
└── seed.js
```

---

## 🔐 Authentication

This API uses **JWT-based authentication**.

Protected routes require an `Authorization` header:

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd car-rental-backend
```

### 2️⃣ Install

```bash
npm install
```

### 3️⃣ Environment Variables

Create a .env file in the root directory:

```bash
PORT=3000
DATABASE_URL=postgresql://username:password@host:port/database
JWT_SECRET=your_jwt_secret
```

### 4️⃣ Prisma Migration

```bash
npx prisma migrate dev
```

### 5️⃣ Seed Initial Data

Seed sample cars into the database:

```bash
npx prisma db seed
```

Seeded Cars:

- **Honda City (SEDAN)**
- **Hyundai Creta (SUV)**
- **Maruti Swift (HATCHBACK)**

### 6️⃣ Start the Server

```bash
npm run dev
```

Server will run on:

```bash
http://localhost:3000
```

## 📌 API Endpoints

### 👤 User APIs

| Method | Endpoint          | Description                  |
| ------ | ----------------- | ---------------------------- |
| POST   | `/users/register` | Register a new user          |
| POST   | `/users/login`    | Login user and get JWT token |

---

### 🚗 Car APIs

| Method | Endpoint    | Description   |
| ------ | ----------- | ------------- |
| GET    | `/cars`     | Get all cars  |
| GET    | `/cars/:id` | Get car by ID |
| POST   | `/cars`     | Add a new car |

---

### 📅 Booking APIs (Protected)

> 🔒 Requires JWT Authentication

| Method | Endpoint        | Description           |
| ------ | --------------- | --------------------- |
| POST   | `/bookings`     | Create a new booking  |
| GET    | `/bookings`     | Get all user bookings |
| GET    | `/bookings/:id` | Get booking by ID     |

## ⚠️ Error Handling

### The API follows proper HTTP status codes:

- **400 – Invalid inputs**
- **401 – Unauthorized / Invalid token**
- **403 – Booking does not belong to user**
- **404 – Resource not found**
- **409 – Resource already exists**
- **500 – Internal server error**

### 📅 Booking Rules

- **Start date cannot be in the past**
- **End date must be after start date**
- **A user can only access their own bookings**

## 📝 Note

This project strictly follows the given assignment requirements while also
incorporating additional validations and real-world design considerations.
The goal is to make the system **production-ready**, **scalable**, and
**easily extensible** for future enhancements.

## 📎 Assignment Reference

Assignment details and requirements can be found at the link below:

🔗 **Assignment Link:**  
https://brindle-goal-102.notion.site/Car-Rental-System-Backend-PostgreSQL-JWT-2a846b36b2e980009dbac0ebe0e9b9a7
