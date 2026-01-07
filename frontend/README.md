# Student Management System - Frontend

React frontend for the Student Management System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will run on http://localhost:3000

## Project Structure

```
src/
├── components/
│   └── StudentTable.jsx      # Table component for displaying students
├── pages/
│   ├── StudentList.jsx       # Main page with student list, search, and filter
│   ├── AddStudent.jsx         # Form to add new students
│   └── EditStudent.jsx        # Form to edit existing students
├── services/
│   └── studentService.js     # API service layer for backend communication
├── App.js                     # Main app component with routing
└── index.js                   # Entry point
```

## API Integration

The frontend connects to the backend API at `http://localhost:8080/api/students`.

Make sure the backend is running before starting the frontend.

## Development

All components are set up with TODO comments indicating what needs to be implemented. Start by:

1. Implementing the API service methods in `studentService.js`
2. Building the StudentTable component
3. Implementing the StudentList page with search and filter
4. Creating the AddStudent form
5. Creating the EditStudent form
