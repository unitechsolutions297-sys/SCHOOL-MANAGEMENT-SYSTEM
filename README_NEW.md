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
└── prisma.ts               # Prisma client utility
prisma/
├── schema.prisma           # Database schema
└── migrations/             # Database migration files
```

## Database Schema

### Student
- id (primary key)
- name
- email (unique)
- dateOfBirth
- gradeLevel

### Teacher
- id (primary key)
- name
- email (unique)
- subject

### Course
- id (primary key)
- name
- description
- teacherId (foreign key)

### Enrollment
- id (primary key)
- studentId (foreign key)
- courseId (foreign key)
- unique constraint: (studentId, courseId)

### Attendance
- id (primary key)
- studentId (foreign key)
- courseId (foreign key)
- date
- status (Present, Absent, Late)
- unique constraint: (studentId, courseId, date)

### Grade
- id (primary key)
- studentId (foreign key)
- courseId (foreign key)
- score (0-100)
- grade (A-F)
- unique constraint: (studentId, courseId)

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create a new student
- `GET /api/students/[id]` - Get student details
- `PUT /api/students/[id]` - Update student
- `DELETE /api/students/[id]` - Delete student

### Teachers
- `GET /api/teachers` - Get all teachers
- `POST /api/teachers` - Create a new teacher
- `GET /api/teachers/[id]` - Get teacher details
- `PUT /api/teachers/[id]` - Update teacher
- `DELETE /api/teachers/[id]` - Delete teacher

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create a new course
- `GET /api/courses/[id]` - Get course details
- `PUT /api/courses/[id]` - Update course
- `DELETE /api/courses/[id]` - Delete course

### Enrollments
- `GET /api/enrollments` - Get all enrollments
- `POST /api/enrollments` - Enroll student in course
- `DELETE /api/enrollments/[id]` - Remove enrollment

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/[id]` - Update attendance
- `DELETE /api/attendance/[id]` - Delete attendance record

### Grades
- `GET /api/grades` - Get all grades
- `POST /api/grades` - Assign grade to student
- `PUT /api/grades/[id]` - Update grade
- `DELETE /api/grades/[id]` - Delete grade

## Available Scripts

### Development

```bash
npm run dev
```

Runs the development server at http://localhost:3000

### Production Build

```bash
npm run build
```

Builds the application for production.

```bash
npm run start
```

Starts the production server.

### Linting

```bash
npm run lint
```

Runs ESLint to check code quality.

## Usage Guide

### Dashboard
The dashboard provides quick access to all major features and displays statistics.

### Managing Students
1. Navigate to the "Students" page
2. Click "+ Add Student" to create a new student
3. Fill in the student details (name, email, date of birth, grade level)
4. Click "Create" to save
5. Edit or delete existing students using the action buttons in the table

### Managing Teachers
Similar workflow to students:
1. Go to "Teachers" page
2. Click "+ Add Teacher"
3. Enter teacher details (name, email, subject)
4. Save, edit, or delete as needed

### Managing Courses
1. Navigate to "Courses" page
2. Click "+ Add Course"
3. Select a teacher and add course details
4. Save, edit, or delete courses

### Marking Attendance
1. Go to "Attendance" page
2. Click "+ Mark Attendance"
3. Select student, course, date, and attendance status
4. Submit to record attendance
5. Edit or delete records as needed

### Assigning Grades
1. Navigate to "Grades" page
2. Click "+ Assign Grade"
3. Select student and course
4. Enter score (0-100) - letter grade auto-calculates
5. Optionally override the auto-calculated grade
6. Save, edit, or delete grades

## Styling

The application uses Tailwind CSS for all styling. The color scheme includes:
- Primary: Blue (#2563EB)
- Success: Green (#10B981)
- Danger: Red (#EF4444)
- Warning: Yellow (#F59E0B)
- Secondary: Gray tones

## Error Handling

The application includes comprehensive error handling:
- API validation with proper HTTP status codes
- Client-side form validation
- User-friendly error messages
- Duplicate email prevention
- Data integrity checks

## Performance

- Optimized database queries with Prisma
- Client-side caching where appropriate
- Efficient API routes
- Tailwind CSS for minimal CSS bundle

## Future Enhancements

- User authentication and authorization
- Role-based access control (Admin, Teacher, Student)
- Advanced reporting and analytics
- Bulk operations (import/export)
- Email notifications
- Student and parent portals
- Transcript generation
- Class scheduling
- Fee management

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the Next.js documentation or Prisma documentation for database-related questions.
