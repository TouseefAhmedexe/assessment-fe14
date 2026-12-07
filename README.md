# FE14 - React Context API and Global State Management

## Task Description

This project is an employee portal built as part of the FE14 assignment on React Context API and Global State Management. The goal is to manage shared application state across multiple components without prop drilling, using React's built-in Context API.

The portal covers three separate contexts: authentication, theme, and employee data. Users can log in, view and manage employees, switch between light and dark themes, and see their logged-in information across all pages.

## Tech Stack

- React 19
- Vite
- React Router DOM v7
- CSS (plain, no external UI library)

## Project Structure

```
assessment-fe14/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── contexts/
│   │   ├── AppProviders.jsx
│   │   ├── AuthContext.jsx
│   │   ├── EmployeeContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/
│   │   ├── AddEmployee.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EmployeeDetail.jsx
│   │   ├── EmployeeList.jsx
│   │   └── Login.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Contexts

| Context | Purpose |
|---|---|
| AuthContext | Manages login/logout state and logged-in user info |
| ThemeContext | Manages light and dark theme toggle |
| EmployeeContext | Manages employee list with add, update, and delete using useReducer |
| AppProviders | Combines all three providers into one wrapper component |

## Pages

| Page | Route | Description |
|---|---|---|
| Login | `/` | Login form, consumes AuthContext |
| Dashboard | `/dashboard` | Shows logged-in user info and employee stats |
| Employee List | `/employees` | Table of all employees with view and delete actions |
| Add Employee | `/add-employee` | Form to add a new employee |
| Employee Detail | `/employees/:id` | View and update an existing employee |

## How to Run

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

**3. Open in browser**

```
http://localhost:5173
```

## Login Credentials

| Username | Password | Role |
|---|---|---|
| admin | admin123 | Admin |
| john | john123 | Manager |
