# CRM System

A Full Stack Customer Relationship Management (CRM) System built using **Spring Boot**, **React.js**, **MySQL**, **JWT Authentication**, and **Role-Based Access Control (RBAC)**.

---

## Project Overview

The CRM System is designed to help organizations efficiently manage customers, sales leads, business opportunities, tasks, and users from a single platform.

The application provides secure authentication, role-based access control, dashboard analytics, and complete CRUD operations for all major CRM modules.

## Features

### Authentication & Security
- Secure JWT Authentication
- Role-Based Access Control (Admin, Manager, Sales Executive)
- Protected Routes
- Password Encryption using BCrypt

### Dashboard
- Dashboard Analytics
- Customer Statistics
- Lead Summary
- Task Summary
- Interactive Pie Charts

### Customer Management
- Add Customer
- Update Customer
- Delete Customer
- Search Customers
- Sorting
- Pagination

### Lead Management
- Add, Edit and Delete Leads
- Lead Status Tracking
- Search, Sorting & Pagination

### Opportunity Management
- Manage Sales Opportunities
- Opportunity Stage Tracking
- Search, Sorting & Pagination

### Task Management
- Assign Tasks
- Task Priority
- Task Status
- Search, Sorting & Pagination

### User Management
- Add Users
- Edit Users
- Activate / Deactivate Users
- Role Management
- Admin Restrictions

### Profile Management
- View Profile
- Edit Profile

### UI Features
- Responsive Design
- Professional Dashboard
- Bootstrap UI
- Toast Notifications
- Loading Indicators

## Technology Stack

| Category | Technologies |
|----------|--------------|
| Frontend | React.js, Bootstrap 5, Axios, React Router |
| Backend | Spring Boot, Spring Security, JWT Authentication |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Testing | Swagger UI, Postman |
| Version Control | Git, GitHub |
| IDE | Eclipse, VS Code |

## Project Architecture

```
CRM-System
│
├── crm-backend
│   ├── Controller
│   ├── Service
│   ├── Repository
│   ├── Entity
│   ├── DTO
│   ├── Security
│   ├── Configuration
│   └── Exception
│
└── crm-frontend
    ├── Components
    ├── Pages
    ├── Services
    ├── Routes
    ├── Layouts
    └── Assets
```

## Getting Started

### Backend

```bash
cd crm-backend
```

Configure your MySQL database credentials in:

```text
src/main/resources/application.properties
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

---

### Frontend

```bash
cd crm-frontend
npm install
npm run dev
```

The frontend will start on:

```text
http://localhost:5173
```

## 📸 Screenshots

### Login Page
![Login](screenshots/Login.png)

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### Customers
![Customers](screenshots/Customers.png)

### Leads
![Leads](screenshots/Leads.png)

### Opportunities
![Opportunities](screenshots/Opportunities.png)

### Tasks
![Tasks](screenshots/Tasks.png)

### Users
![Users](screenshots/Users.png)

### Profile
![Profile](screenshots/Profile.png)

## Future Enhancements

- Forgot Password
- Email Notifications
- Activity Logs
- Customer Reports
- Export Data to Excel/PDF
- Dark Mode
- Docker Deployment
- Cloud Deployment

## Author

**Pratik Kumbhar**

- GitHub: https://github.com/PratikBharatKumbhar

---

If you found this project helpful, feel free to ⭐ the repository.