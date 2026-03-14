# Booking Management System

## Requirements Document

## 1. System Overview

The Booking Management System is a web-based platform designed to help small service businesses manage customer bookings efficiently. The system allows customers to view available services and schedule appointments, while administrators manage services, bookings, and customer records.

This system targets small service providers such as salons, cleaning services, repair technicians, coaching services, and similar businesses that rely on scheduled appointments.

The goal of the system is to simplify scheduling, reduce booking conflicts, and provide a centralized system for managing customers and services.

---

# 2. Types of Users

The system supports two main types of users.

## 2.1 Customers

Customers are users who want to book services offered by the business.

Customers should be able to:

* Create an account
* Log in to the system
* View available services
* Create bookings for services
* View their booking history
* Cancel bookings
* Update their profile information

Customers interact with the system primarily through the frontend interface.

---

## 2.2 Administrators (Staff)

Administrators manage the business operations within the system.

Administrators should be able to:

* View all bookings
* Approve or reject bookings
* Mark bookings as completed
* Manage services offered by the business
* View registered customers
* Update their own profile

Administrators act as the system managers and ensure bookings are handled correctly.

---

# 3. Core System Features

## 3.1 User Authentication

The system must allow users to register and log in securely.

Authentication features include:

* Customer registration
* Login using email and password
* Password hashing for security
* Role-based access (admin vs customer)

Administrators may be created through database seeding or manually in the system.

---

## 3.2 Service Management

Services represent the activities that customers can book.

Each service should contain:

* Service name
* Description
* Price
* Duration

Administrators can:

* Create new services
* Update service details
* Delete services

Customers should only be able to view services, not modify them.

---

## 3.3 Booking Management

Bookings represent appointments scheduled by customers.

A booking contains:

* Customer information
* Service selected
* Date of booking
* Time of booking
* Booking status

The system must ensure that bookings do not collide with existing bookings at the same date and time.

Booking statuses include:

* Pending
* Confirmed
* Completed
* Cancelled

Administrators can update the booking status.

---

# 4. Important Workflows

## 4.1 Customer Booking Workflow

1. Customer registers an account.
2. Customer logs into the system.
3. Customer views available services.
4. Customer selects a service.
5. Customer selects a preferred date and time.
6. Customer submits the booking.
7. The booking is stored with a **Pending** status.
8. Administrator reviews the booking and confirms or cancels it.

---

## 4.2 Administrator Booking Management Workflow

1. Administrator logs into the system.
2. Administrator views the booking dashboard.
3. Administrator reviews pending bookings.
4. Administrator can approve, cancel, or mark bookings as completed.

---

## 4.3 Service Management Workflow

1. Administrator logs in.
2. Administrator navigates to the services management page.
3. Administrator can:

   * Add a new service
   * Edit an existing service
   * Delete a service

Changes to services are immediately reflected for customers.

---

# 5. Information Required to Create a Booking

To create a booking, the following information is required:

* Customer ID
* Selected Service ID
* Booking Date
* Booking Time
* Booking Status (default: pending)

The system must validate that:

* The selected service exists.
* The selected time slot is available.

---

# 6. Problems the System Solves

The Booking Management System solves several operational problems for small businesses.

## 6.1 Prevents Scheduling Conflicts

Manual scheduling can lead to double bookings.
The system prevents this by validating booking time slots.

## 6.2 Improves Customer Convenience

Customers can book services online instead of calling or messaging the business.

## 6.3 Centralizes Booking Data

All bookings are stored in one system, allowing administrators to track appointments and customers easily.

## 6.4 Simplifies Service Management

Administrators can easily update service offerings without needing technical changes.

---

# 7. Assumptions

Several assumptions were made during system design:

* Each booking belongs to one customer and one service.
* A time slot cannot be booked by more than one customer.
* The business operates on a single schedule (no multiple staff scheduling).
* Authentication is handled using token-based authentication.

---

# 8. Future Improvements

With more development time, the system could include:

* Email or SMS booking notifications
* Automatic time slot generation
* Calendar integration
* Payment integration
* Analytics dashboard for administrators
* Multi-staff scheduling support

---

# 9. Summary

The Booking Management System provides a simple but effective solution for managing service bookings. It allows customers to easily schedule appointments while giving administrators full control over services and booking management.

The system is designed to be scalable and adaptable for various service-based businesses.


# Data Model Design

## 1. Overview

The Booking Management System uses MongoDB as the database. MongoDB is a document-based NoSQL database that stores data in flexible JSON-like documents.

The system stores data across three main collections:

* Users
* Services
* Bookings

These collections work together to support authentication, service management, and booking operations.

---

# 2. Collections

## 2.1 Users Collection

The **Users** collection stores all system users including both customers and administrators.

### Fields

| Field     | Type     | Description                          |
| --------- | -------- | ------------------------------------ |
| _id       | ObjectId | Unique identifier for the user       |
| name      | String   | Full name of the user                |
| email     | String   | User email address                   |
| password  | String   | Hashed password                      |
| role      | String   | Role of the user (customer or admin) |
| createdAt | Date     | Date the account was created         |

### Example Document

```json
{
  "_id": "64f8c9e1a12b3c4d5e6f7a8b",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashedpassword",
  "role": "customer",
  "createdAt": "2026-03-20T10:30:00Z"
}
```

### Purpose

The Users collection allows the system to:

* Authenticate users
* Distinguish between customers and administrators
* Track which user created a booking

---

# 2.2 Services Collection

The **Services** collection stores all services offered by the business.

Examples include haircuts, cleaning services, repair services, or coaching sessions.

### Fields

| Field       | Type     | Description                         |
| ----------- | -------- | ----------------------------------- |
| _id         | ObjectId | Unique identifier for the service   |
| name        | String   | Name of the service                 |
| description | String   | Detailed description of the service |
| price       | Number   | Cost of the service                 |
| duration    | Number   | Duration of the service in minutes  |
| createdAt   | Date     | Date the service was created        |

### Example Document

```json
{
  "_id": "64f8d8e1b11c2d3e4f5a6b7c",
  "name": "Haircut",
  "description": "Professional haircut service",
  "price": 20,
  "duration": 30,
  "createdAt": "2026-03-20T11:00:00Z"
}
```

### Purpose

The Services collection allows administrators to:

* Manage services offered by the business
* Define pricing and duration
* Provide service options for customers to book

---

# 2.3 Bookings Collection

The **Bookings** collection stores all booking records created by customers.

Each booking represents an appointment for a specific service at a specific date and time.

### Fields

| Field      | Type     | Description                                               |
| ---------- | -------- | --------------------------------------------------------- |
| _id        | ObjectId | Unique identifier for the booking                         |
| customerId | ObjectId | Reference to the user who made the booking                |
| serviceId  | ObjectId | Reference to the selected service                         |
| date       | Date     | Booking date                                              |
| time       | String   | Booking time                                              |
| status     | String   | Booking status (pending, confirmed, completed, cancelled) |
| createdAt  | Date     | Date the booking was created                              |

### Example Document

```json
{
  "_id": "64f8e9f2c33d4e5f6a7b8c9d",
  "customerId": "64f8c9e1a12b3c4d5e6f7a8b",
  "serviceId": "64f8d8e1b11c2d3e4f5a6b7c",
  "date": "2026-03-25",
  "time": "10:00",
  "status": "pending",
  "createdAt": "2026-03-20T12:00:00Z"
}
```

### Purpose

The Bookings collection allows the system to:

* Store customer appointments
* Track booking status
* Manage scheduling
* Prevent booking conflicts

---

# 3. Relationships Between Collections

The collections are related as follows:

* One **user can create multiple bookings**
* One **service can appear in many bookings**
* Each **booking belongs to one customer and one service**

This creates a simple and efficient relationship structure.

---

# 4. Data Relationship 

```

Explanation:

* A **User** can create many bookings.
* Each **Booking** references a single service.
* A **Service** can be booked many times.

---

# 5. Why This Data Model Works

This data structure provides several advantages:

* Clear separation of users, services, and bookings
* Easy querying of booking data
* Efficient relationship tracking using MongoDB ObjectIds
* Scalable structure for future features such as payments or notifications

This model supports all system requirements while remaining simple and easy to maintain.
