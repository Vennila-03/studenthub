# StudentHub

StudentHub is a responsive student registration and management dashboard built for the Codomax Internship Week 2 assignment. It helps campus administrators register students, maintain profiles, and find records from one organized workspace.

## Problem statement

Student information can become difficult to organize when registration details are kept in scattered documents or manually maintained lists. Finding records, correcting information, and keeping a current view of enrollment takes time.

## Proposed solution

StudentHub provides a single browser-based dashboard for student registration and record management. It validates student details, supports search and filters, and saves changes in the browser so the data remains available after refresh.

## Key features

- Dashboard with live counts for total, male, female, and represented departments.
- Recent registrations, directory preview, and quick student registration.
- Student registration with generated unique IDs and required-field, email, phone, and duplicate-email validation.
- Five clearly labeled fictional sample student records are added only when the current LocalStorage key is absent and no records from the previous app key can be migrated.
- Student profiles with personal, academic, college, address, and registration information.
- Student directory with search by name, ID, or email, plus department, year, and gender filters.
- Edit and delete actions with validation and a deletion confirmation dialog.
- Success and error notifications, helpful empty states, and responsive navigation.
- LocalStorage persistence. The current version does not require a backend or database.

## Technologies used

- React with functional components and hooks
- Vite
- JavaScript and CSS
- Lucide React icons
- Browser LocalStorage

## Project folder structure

```text
studenthub/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ConfirmDialog.jsx
│   │   ├── DashboardCards.jsx
│   │   ├── DemoNotice.jsx
│   │   ├── Header.jsx
│   │   ├── Notification.jsx
│   │   ├── SearchFilter.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StudentDetails.jsx
│   │   ├── StudentForm.jsx
│   │   ├── StudentTable.jsx
│   │   └── studentOptions.js
│   ├── hooks/
│   │   └── useStudents.js
│   ├── pages/
│   │   ├── AddStudent.jsx
│   │   ├── Dashboard.jsx
│   │   └── Students.jsx
│   ├── utils/
│   │   ├── demoStudents.js
│   │   ├── storage.js
│   │   └── validation.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation

Install Node.js, then open a terminal in this project folder and install dependencies:

```bash
npm install
```

## Run the project

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). To create a production build, run `npm run build`.

## Screenshots

Add screenshots of the dashboard, student directory, and registration form here.

## Future enhancements

- Optional API-backed data sync and authentication.
- CSV import and export for student records.
- Pagination and additional enrollment analytics.
- Configurable profile fields and academic terms.
