# Student Management System

A full-stack web application built using Spring Boot and React that allows users to manage student records with CRUD operations.

---

## Features
- Add new students
- View all students
- Update student details
- Delete students
- Search students by name
- Filter students by department

---

## Tech Stack

### Backend
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL / PostgreSQL
- Maven

### Frontend
- React
- Axios
- React Router
- CSS / Material UI (optional)

---

## Project Structure

### Backend (Spring Boot)

src/main/java/com/example/studentmanagement
├── controller
│   └── StudentController.java
├── service
│   ├── StudentService.java
│   └── StudentServiceImpl.java
├── repository
│   └── StudentRepository.java
├── dto
│   ├── StudentRequest.java
│   └── StudentResponse.java
├── entity
│   └── Student.java
├── exception
│   ├── ResourceNotFoundException.java
│   └── GlobalExceptionHandler.java
└── StudentManagementApplication.java

---

### Frontend (React)

src/
├── components
│   └── StudentTable.jsx
├── pages
│   ├── StudentList.jsx
│   ├── AddStudent.jsx
│   └── EditStudent.jsx
├── services
│   └── studentService.js
├── App.js
└── index.js

---

## API Endpoints

| Method | Endpoint              | Description          |
|------|-----------------------|----------------------|
| POST | /api/students         | Add student          |
| GET  | /api/students         | Get all students     |
| GET  | /api/students/{id}    | Get student by ID    |
| PUT  | /api/students/{id}    | Update student       |
| DELETE | /api/students/{id}  | Delete student       |

---

## How to Run

### Backend

Navigate to the backend directory and use the Maven wrapper:

```bash
cd backend
./mvnw spring-boot:run
```

**Note:** If you get "command not found", make sure you're in the `backend` directory and use `./mvnw` (with `./`) instead of `mvn`. The Maven wrapper (`mvnw`) doesn't require Maven to be installed separately.

Alternatively, you can use the provided run script:
```bash
cd backend
./run.sh
```

### Frontend
```bash
npm install
npm start
```

---

## Future Enhancements
- Authentication & Authorization
- Pagination
- Export students to CSV
- Deployment with Docker
