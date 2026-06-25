# AffordMed Campus Evaluation – Notification Service

## Candidate Details

**Name:** Kusuma Saisri Kambala  
**Roll Number:** 23PA1A4553  
**College:** Vishnu Institute of Technology  
**Branch:** Artificial Intelligence & Data Science

---

# Project Overview

This project was developed as part of the AffordMed Campus Evaluation.

The objective was to design and implement a scalable Notification Service that authenticates users, retrieves notifications from the provided APIs, and displays them through a responsive frontend application while following the evaluation requirements.

---

# Stage 1 – Requirement Analysis

Studied the notification service requirements and identified:

- Authentication flow
- Notification retrieval flow
- User interaction flow
- Notification filtering requirements
- Pagination requirements
- Logging requirements

---

# Stage 2 – System Design

Designed the notification service architecture including:

- Frontend Application
- Backend Services
- Authentication API
- Notification API
- Logging Service

The design document is available in:

```text
notification-system-design.md
```

---

# Stage 3 – API Integration Planning

Identified and configured:

- Authentication Endpoint
- Notifications Endpoint
- Logging Endpoint

Implemented secure token-based authentication using Bearer Tokens.

---

# Stage 4 – Frontend Development

Developed a React-based frontend using:

- React
- Vite
- Material UI

Implemented:

- Notifications Page
- Notification Cards
- Filter Components
- Pagination UI
- Error Handling
- Loading States

---

# Stage 5 – Backend Integration

Integrated:

- Authentication API
- Notifications API

Implemented:

- Access Token Generation
- API Request Handling
- Response Processing

---

# Stage 6 – Notification Service Implementation

Implemented:

- Notification Retrieval
- Notification Rendering
- Notification Filtering
- Pagination Support
- State Management using React Hooks

Files:

```text
notification-app-fe/src/pages
notification-app-fe/src/hooks
notification-app-fe/src/components
notification-app-fe/src/api
```

---

# Stage 7 – Logging Middleware

Logging middleware support was included as part of the project structure.

Directory:

```text
logging-middleware
```

Logging events can be extended to capture:

- Authentication Events
- Notification Fetch Events
- Error Events
- User Actions

---

# Project Structure

```text
Campus-Evaluation-FS
│
├── logging-middleware
│
├── notification-app-be
│
├── notification-app-fe
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── hooks
│   │   └── pages
│
└── notification-system-design.md
```

---

# Tech Stack

## Frontend

- React
- Vite
- JavaScript
- Material UI

## Backend

- Node.js
- Express.js

---

# APIs Used

## Authentication API

Used for generating access tokens.

## Notifications API

Used for retrieving notifications.

## Logging API

Used for logging application events.

---

# Features Implemented

- User Authentication
- Notification Retrieval
- Notification Display
- Notification Filtering
- Pagination
- Error Handling
- API Integration
- React Hooks State Management
- Responsive UI

---

# Running the Project

## Frontend

```bash
cd notification-app-fe
npm install
npm run dev
```

## Backend

```bash
cd notification-app-be
npm install
npm start
```

---

# Author

**Kusuma Saisri Kambala**  
Roll Number: **23PA1A4553**  
Vishnu Institute of Technology