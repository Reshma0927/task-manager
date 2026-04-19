# 🚀 Task Manager App (FULL Stack)

A full-stack Task Manager web application built using the MERN stack (MongoDB, Express, React, Node.js).  
It allows users to register, login, and manage their personal tasks in real time.

---

## 🌐 Live Demo

👉 Frontend: https://task-manager-r0auct8nq-reshma0927s-projects.vercel.app
👉 Backend API: https://task-manager-cpgi.onrender.com

---

## 📸 Features

- 🔐 User Signup & Login (Authentication)
- 📝 Add Tasks
- 📋 View Personal Tasks
- ❌ Delete Tasks
- 👤 User-specific task separation
- 🌐 Fully deployed full-stack application

---

## 🛠️ Tech Stack

### Frontend:
- React.js
- Axios
- React Router DOM
- CSS

### Backend:
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs

### Deployment:
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## 📂 Project Structure


project-root/
│
├── backend/
│ ├── models/
│ ├── routes/
│ ├── server.js
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── App.jsx
│


---

## 🚀 Installation (Run Locally)

### 1️⃣ Clone Repository
```bash
git clone https://github.com/reshma0927/task-manager
2️⃣ Backend Setup
cd backend
npm install

Create .env file:

MONGO_URL=your_mongodb_connection_string

Run backend:

node server.js
3️⃣ Frontend Setup
cd frontend
npm install
npm run dev
🔗 API Endpoints
Auth Routes:
POST /api/auth/signup → Register user
POST /api/auth/login → Login user
Task Routes:
POST /api/tasks/add → Add task
GET /api/tasks/:userId → Get user tasks
DELETE /api/tasks/:id → Delete task
📌 Future Improvements
JWT Authentication 🔐
Update/Edit Tasks ✏️
Profile System 👤
Better UI/UX 🎨
Notifications 🔔
👨‍💻 Author

RESHMA
B.Tech CSE Student

⭐ If you like this project

Give it a ⭐ on GitHub and share it 🚀
