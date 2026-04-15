# 🎟️ Book My Ticket – Scalable Backend with Auth & Concurrency Control

A production-grade ticket booking backend built using Node.js and PostgreSQL, extended from an existing codebase with JWT-based authentication and a concurrency-safe seat booking system using transaction-level locking.

---

## 🚀 Overview

This project simulates a real-world backend scenario where an existing system is extended with:

- Secure user authentication
- Protected booking workflows
- Concurrency-safe seat allocation

The system ensures **atomic seat booking under concurrent requests**, preventing race conditions and duplicate bookings.

---

## ✨ Key Features

- 🔐 **JWT Authentication**
  - User registration and login
  - Stateless session management

- 🎟️ **Seat Booking System**
  - Book seats via API
  - Associate bookings with users

- ⚡ **Concurrency Safety**
  - PostgreSQL transactions (`BEGIN / COMMIT / ROLLBACK`)
  - Row-level locking using `FOR UPDATE`
  - Prevents duplicate bookings under high concurrency

- 🛡️ **Protected Routes**
  - Booking endpoints accessible only to authenticated users

- 🧱 **Codebase Extension**
  - Built on top of an existing production-style starter project
  - No breaking changes to original endpoints

---

## 🛠️ Tech Stack

| Layer        | Technology        |
|-------------|------------------|
| Backend     | Node.js, Express |
| Database    | PostgreSQL (pg Pool) |
| Auth        | JSON Web Tokens (JWT) |
| Security    | bcrypt (password hashing) |
| Middleware  | Express Middleware |
| Utilities   | dotenv, cors |

---

## 📁 Project Structure
```book-my-ticket/
│
├── index.mjs # Main entry point (server + routes)
├── index.html # Basic frontend/testing UI
│
├── src/
│ ├── middleware/
│ │ └── auth.middleware.js
│ ├── routes/
│ │ └── auth.routes.js
│ └── utils/
│
├── .env
├── package.json
└── README.md
```
---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/book-my-ticket.git
cd book-my-ticket
npm install
```
