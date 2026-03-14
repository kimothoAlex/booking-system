# Booking Management System

A full-stack booking platform where customers can view services and create bookings while administrators manage services, customers, and booking approvals.

## Features

### Customer

* Register account
* Login / Logout
* View services
* Create bookings
* View personal bookings
* Update profile

### Admin

* Manage services (Create, Update, Delete)
* Manage bookings (Approve, Complete, Cancel)
* View customers
* View profile

---

# Tech Stack

Frontend

* Next.js
* TailwindCSS

Backend

* NestJS
* MongoDB

---

# Project Structure

```
project-root
│
├── backend     (NestJS API)
├── frontend    (Next.js App)
└── README.md
```

---

# Quick Start (2 Minutes)

## 1. Clone Repository

```
git clone https://github.com/kimothoAlex/booking-system.git
cd booking system
```

---

## 2. Install Dependencies

Backend

```
cd backend
npm install
```

Frontend

```
cd ../frontend
npm install
```

---

## 3. Start MongoDB

Make sure MongoDB is running locally:

```
mongod
```

---

## 4. Start Backend

```
cd backend
npm run start:dev
```

Backend runs at:

```
http://localhost:3000
```

A default admin account is created automatically.

Admin Login:

```
Email: admin@system.com
Password: admin123
```

---

## 5. Start Frontend

```
cd frontend
npm run dev
```

Frontend runs at:

```
http://localhost:3001
```

---

# Usage

### Customer Workflow

1. Register account
2. Login
3. View available services
4. Create booking
5. Track booking status

### Admin Workflow

1. Login using admin account
2. Manage services
3. Approve or cancel bookings
4. View customers

---

# API Endpoints

Authentication

```
POST /auth/register
POST /auth/login
```

Services

```
GET /services
POST /services
PATCH /services/:id
DELETE /services/:id
```

Bookings

```
POST /bookings
GET /bookings
GET /bookings/customer/:customerId
PATCH /bookings/:id/status
```

Users

```
GET /users
PATCH /users/:id
```

---

# Default Admin Account

Created automatically when backend starts.

```
Email: admin@system.com
Password: admin123
```

---

# Improvements (Future Work)

* JWT route protection middleware
* Available time-slot generation
* Email notifications for bookings
* Payment integration
# booking-system
