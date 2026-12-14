# Attendify – Student Attendance Management System

Attendify is a web-based Student Attendance Management System developed using the MERN stack. It helps administrators manage student information, record daily attendance, and monitor attendance records through a simple and user-friendly interface.

## Features

- Admin login with JWT-based authentication.
- Secure password hashing using bcrypt.
- Protected admin registration using a registration secret key.
- Add, view, search, and delete student records.
- Mark attendance as Present, Absent, or Late.
- View attendance records by date.
- Update previously recorded attendance.
- Dashboard displaying student and attendance statistics.
- Input validation and error handling.
- MongoDB database integration.

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
Attendify/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Nethra-31/Attendify---Student-Attendance-Management-System.git
cd Attendify---Student-Attendance-Management-System
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/attendify
JWT_SECRET=your_long_random_secret
ADMIN_REGISTRATION_KEY=your_admin_registration_secret
```

Replace both secret values with strong, randomly generated values. Never share or commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at the Vite development URL, usually:

`http://localhost:5173`

## Admin Registration and Authentication

Admin registration is protected using the `ADMIN_REGISTRATION_KEY` environment variable.

To register the initial admin, send a POST request to:

`/api/auth/register`

Include the following request header:

```text
x-admin-registration-key: your_admin_registration_secret
```

The header value must match the `ADMIN_REGISTRATION_KEY` configured in the backend `.env` file.

Admin login is available through:

`POST /api/auth/login`

Successful login returns a JWT token, which is used to access protected API endpoints.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register admin (requires registration key) |
| POST | `/api/auth/login` | Admin login |
| GET | `/api/students` | Get students |
| POST | `/api/students` | Add a student |
| DELETE | `/api/students/:id` | Delete a student |
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance/date/:date` | Get attendance by date |
| GET | `/api/attendance/student/:studentId` | Get student attendance |
| PUT | `/api/attendance/:id` | Update attendance |

Protected endpoints require a valid JWT token in the Authorization header:

```text
Authorization: Bearer your_jwt_token
```

## Database

Attendify uses MongoDB with Mongoose models for:

- **Admin:** Stores administrator account details.
- **Student:** Stores student information.
- **Attendance:** Stores daily attendance records.

## Testing and Validation

The following application workflows have been manually checked:

- Admin login and authentication.
- Protected route access and logout.
- Adding, viewing, searching, and deleting students.
- Student input validation and duplicate record handling.
- Creating and updating attendance records.
- Preventing duplicate attendance entries for the same student and date.
- Rejecting invalid attendance statuses.
- Admin registration security when the registration key is missing.

## Future Improvements

- Automated backend and frontend testing.
- Attendance percentage reports.
- Export attendance reports.
- Deployment for public access.

## Author

Developed as a Student Attendance Management System project using the MERN stack.
