# Employee Management Dashboard

## Project Overview

This is a React-based Employee Management Dashboard built to manage employee information efficiently. The application includes authentication, employee CRUD operations (Add, Edit, Delete), search and filter functionality, profile image upload with preview, and print functionality. The dashboard also provides a summary of employees and handles empty and filtered states gracefully.

This project is designed as a frontend-only application with localStorage acting as a mock backend.

---

## Tech Stack

* **React.js** (JavaScript, functional components)
* **Vite** (fast development environment)
* **Material UI** (UI components and layout)
* **Formik + Yup** (form handling and validation)
* **LocalStorage** (mock backend for storing employee data)

---

## Features

* **Authentication**

  * Simple mock login system
  * Prevents access to dashboard without login
* **Dashboard Summary**

  * Shows total employees
  * Active vs Inactive employee counts
* **Employee CRUD**

  * Add, Edit, Delete employees
  * Active / Inactive toggle
  * Profile image upload with preview
* **Search & Filter**

  * Search by employee name
  * Filter by gender and status
  * Combined filtering logic
  * Clear individual filters using a clear icon
  * Clear all filters using "Clear All" button
* **Confirmation Dialog**

  * Delete employee uses Material UI Dialog instead of browser alert
* **Empty State UI**

  * Displays a friendly message when no employees are present
  * Displays appropriate message when filters return no results
* **Print Functionality**

  * Print employee list directly from the dashboard
* **Form Validations**

  * Name: Only letters, 3–50 characters
  * Date of Birth: Cannot be in the future
  * Gender and State are required
* **UI / UX**

  * Clean, responsive layout with modern design
  * Proper spacing and readable typography

---

## Folder Structure (created using AI)

```
employee-management-dashboard/
│
├─ public/
│
├─ src/
│  ├─ components/
│  │  ├─ Dashboard/
│  │  │  ├─ EmployeeForm.jsx
│  │  │  ├─ EmployeeTable.jsx
│  │  │  ├─ EmployeeFilters.jsx
│  │  │  ├─ SummaryCards.jsx
│  │  │  └─ ConfirmDeleteDialog.jsx
│  │  └─ Auth/
│  │     └─ Login.jsx
│  ├─ services/
│  │  └─ employeeService.js
│  ├─ App.jsx
│  └─ main.jsx
│
├─ package.json
└─ README.md
```

---

## Steps to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/FaizanHashmi3/employee-management-dashboard.git
cd employee-management-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open the app in your browser:

```
http://localhost:5173
```

---

## Assumptions & Design Decisions

* **localStorage** is used as a mock backend for simplicity.
* Profile images are stored as **Base64 strings**.
* The same form component is reused for **Add/Edit** operations.
* Deletion uses a **confirmation dialog** for better UX.
* Filters update results in **real-time** without page reloads.
* Empty and filtered states have **friendly messages** for the user.
* Dashboard summary cards update **instantly** on CRUD operations.

---

## Screenshots / Demo

![alt text](image.png)
![alt text](image-1.png)

* Login Page
* Dashboard Overview
* Add / Edit Employee
* Search & Filter
* Print Employee List
* Empty / Filtered States

---

## Author

**Faizan Hashmi**
Frontend Developer 
