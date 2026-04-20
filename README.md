# School Management System

A complete school management system website built with Next.js, TypeScript, Tailwind CSS, and Prisma with SQLite.

## Features

### 1. Student Management
- Create, read, update, and delete (CRUD) student records
- Track student information: name, email, date of birth, grade level
- View student details and associated courses

### 2. Teacher Management
- CRUD operations for teacher records
- Manage teacher information: name, email, subject
- View courses assigned to teachers

### 3. Course Management
- CRUD operations for courses
- Assign teachers to courses
- View enrolled students in each course
- Course descriptions and details

### 4. Attendance Tracking
- Mark student attendance for courses on specific dates
- Track attendance status: Present, Absent, Late
- Edit and delete attendance records
- View attendance history

### 5. Grade Management
- Assign grades to students for courses
- Track scores and letter grades (A-F)
- Auto-calculate letter grades from scores
- Edit and delete grade records
- View grade history

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Forms**: React Hook Form for form handling
- **Validation**: Zod for schema validation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Initialize the database:
```bash
npx prisma migrate dev --name init
```

This command creates the SQLite database (`dev.db`) with all necessary tables.

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

The application will automatically redirect to the dashboard.

## Project Structure

```
app/
├── api/                      # API routes
│   ├── students/            # Student endpoints
│   ├── teachers/            # Teacher endpoints
│   ├── courses/             # Course endpoints
│   ├── enrollments/          # Course enrollment endpoints
│   ├── attendance/           # Attendance tracking endpoints
│   └── grades/              # Grade management endpoints
├── components/              # Reusable components
│   ├── Navigation.tsx       # Top navigation bar
│   ├── Button.tsx           # Button component
│   ├── Modal.tsx            # Modal dialog component
│   ├── Form.tsx             # Form inputs and utilities
│   ├── Table.tsx            # Table display component
│   ├── Alert.tsx            # Alert/notification component
│   └── Card.tsx             # Card component
├── dashboard/               # Dashboard page
├── students/                # Students management page
├── teachers/                # Teachers management page
├── courses/                 # Courses management page
├── attendance/              # Attendance tracking page
├── grades/                  # Grade management page
└── layout.tsx              # Root layout with navigation
lib/
