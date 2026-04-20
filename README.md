# SkillStack — Online Course Platform

A full-stack online learning platform built with Node.js, Express, MongoDB, and Angular.

## 🚀 Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT

**Frontend:** Angular 21, Bootstrap 5

---

## ✨ Features

- User authentication (Register/Login) with JWT
- Two roles: Instructor & Student
- Instructors can create, edit, delete courses and manage lessons
- Students can enroll in courses and track progress
- Comments on lessons
- Course ratings and reviews
- Search and filter courses
- Dark/Light theme toggle
- Fully responsive design

---

## 📁 Project Structure

```
online-course-platform/
├── backend/
│   ├── controller/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── util/
│   ├── validations/
│   ├── app.js
│   └── server.js
└── frontend/
    └── src/
        └── app/
            ├── components/
            ├── pages/
            └── services/
```

---

## ⚙️ How to Run

### Prerequisites
- Node.js v18+
- MongoDB
- Angular CLI

---

### Backend

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/online-course-platform
JWT_SECRET="k9@X#vL2!pQ7z$T8mN4rB%YwC1&uF5*Hj"
```

```bash
npm run dev
```

Server runs on `http://localhost:3000`

---

### Frontend

```bash
cd frontend
npm install
ng serve
```

App runs on `http://localhost:4200`

---

## 📮 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses | Get all courses |
| POST | /api/courses | Create course (instructor) |
| GET | /api/courses/:id | Get single course |
| PUT | /api/courses/:id | Update course (instructor) |
| DELETE | /api/courses/:id | Delete course (instructor) |
| POST | /api/courses/:id/rate | Rate course (student) |

### Lessons
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses/:id/lessons | Get course lessons |
| POST | /api/courses/:id/lessons | Create lesson (instructor) |
| PUT | /api/courses/:id/lessons/:id | Update lesson |
| DELETE | /api/courses/:id/lessons/:id | Delete lesson |

### Enrollments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/courses/:id/enroll | Enroll in course |
| GET | /api/enrollments/my | Get my enrollments |
| DELETE | /api/courses/:id/enroll | Unenroll |
| GET | /api/enrollments/:id/progress | Get progress |
| POST | /api/enrollments/:id/lessons/:id/complete | Mark lesson complete |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/lessons/:id/comments | Get comments |
| POST | /api/lessons/:id/comments | Add comment |
| PUT | /api/comments/:id | Update comment |
| DELETE | /api/comments/:id | Delete comment |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users/me | Get my profile |
| PUT | /api/users/me | Update profile |
| PATCH | /api/users/me/change-password | Change password |

---

## 🔐 Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 3000) |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | JWT secret key |

---

## 👩‍💻 Author

Mariam Mohamed— ITI Full Stack Track
