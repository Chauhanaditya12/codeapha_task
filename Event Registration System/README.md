# 🎟️ Event Registration System

A full-stack **Event Registration System** built using the **MERN stack** (MongoDB, Express.js, React, Node.js).  
This application allows users to register for events and enables administrators to manage events and participant data efficiently.

---

## 🚀 Features

### User Features
- User registration and login
- Browse available events
- Register for events
- View registered events

### Admin Features
- Create, update, and delete events
- View registered participants
- Manage event details
- Secure admin access

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- dotenv
- cors

### Frontend
- React
- Axios
- CSS / Tailwind (if used)

---

## 📁 Project Structure

Event Registration System/
├── backend/
│ ├── config/
│ │ └── db.js
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── .env
│ ├── index.js
│ └── package.json
│
└── frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── App.jsx
│ └── main.jsx
├── index.html
├── package.json


---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v16+)
- npm
- MongoDB (local or MongoDB Atlas)

---

## 🔧 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Chauhanaditya12/codeapha_task.git
cd "Event Registration System"


2️⃣ Backend Setup
cd backend
npm install


Create a .env file in backend/:

PORT=5000
MONGO_URI=mongodb://localhost:27017/event-registration
JWT_SECRET=your_secret_key


Start the backend server:

npm run dev


Backend runs on:

http://localhost:5000

3️⃣ Frontend Setup
cd ../frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173
