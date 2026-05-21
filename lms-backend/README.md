# LMS Backend System

A scalable Learning Management System (LMS) backend built with Node.js, Express, GraphQL, MongoDB, Apollo Server, JWT authentication, SSE real-time updates, PM2 cron jobs, Swagger API documentation, and Jest testing.

---

# Features

## Authentication

* JWT Authentication
* Admin & Student Roles
* Login APIs
* Role-based Authorization

## GraphQL APIs

* Apollo GraphQL Server
* Modular Schemas & Resolvers
* Protected Queries & Mutations

## Course Management

* Public & Private Courses
* Course Subscription
* Duplicate Subscription Prevention
* Capacity Validation
* My Courses Dashboard

## Real-Time Updates

* Server-Sent Events (SSE)
* Live Enrolled Count Updates

## Reporting

* Login Statistics Report
* User-wise Login Tracking
* Daily Statistics
* Admin-only Reporting APIs

## PM2 Cron Jobs

* Daily Log Backup ZIP Creation
* Daily Statistics Consolidation

## API Documentation

* Swagger Documentation
* GraphQL Endpoint Documentation

## Testing

* Jest + Supertest
* GraphQL API Testing
* Authentication Testing
* Coverage > 90%

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* GraphQL
* Apollo Server
* JWT
* PM2
* Swagger
* Jest
* Supertest
* SSE

---

# Project Structure

```bash
lms-backend
│
├── src
│   ├── config
│   ├── controllers
│   ├── cron
│   ├── graphql
│   │   ├── resolvers
│   │   └── schemas
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   └── validations
│
├── docs
├── tests
├── coverage
├── logs
├── backup
├── .env
├── ecosystem.config.js
├── package.json
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/your-username/lms-backend.git

cd lms-backend
```

---

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

# Run Application

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

---

# PM2 Setup

## Start Application

```bash
pm2 start ecosystem.config.js
```

## View Logs

```bash
pm2 logs
```

## PM2 List

```bash
pm2 list
```

## Stop Application

```bash
pm2 stop lms-backend
```

---

# Daily Cron Features

The PM2 cron job runs daily for:

1. Zipping log files into backup folder
2. Saving daily statistics into database

Backup files are generated daily inside:

```bash
backup/
```

---

# GraphQL Endpoint

```bash
http://localhost:3000/graphql
```

---

# Swagger API Documentation

```bash
http://localhost:3000/api-docs
```

---

# SSE Endpoint

```bash
http://localhost:3000/api/sse/course-updates
```

---

# Sample GraphQL Queries

## Fetch Courses

```graphql
query {
  courses {
    title
    instructor
    enrolledCount
  }
}
```

---

## Subscribe Course

```graphql
mutation {
  subscribeCourse(
    userId: "USER_ID"
    courseId: "COURSE_ID"
  ) {
    success
    message
  }
}
```

---

## Login Report

```graphql
query {
  loginReport {
    firstName
    email
    totalLogins
    lastLogin
  }
}
```

---

# Running Tests

## Run Tests

```bash
npm test
```

## Run Coverage

```bash
npm run test:coverage
```

---

# Coverage Summary

* Statements: 90%+
* Branches: 90%+
* Functions: 90%+
* Lines: 90%+

---

# GitHub Repository Setup

## Initialize Git

```bash
git init
```

## Add Remote Repository

```bash
git remote add origin https://github.com/your-username/lms-backend.git
```

## Commit Changes

```bash
git add .

git commit -m "Initial LMS Backend Project"
```

## Push Code

```bash
git branch -M main

git push -u origin main
```

---

# Suggested Repository Name

* lms-backend
* graphql-lms-backend
* nodejs-lms-system
* lms-management-system

---

# Author

Vishal Gohil

---

# License

This project is for learning and educational purposes.
