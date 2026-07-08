# MERN Commerce

A production-oriented full-stack eCommerce application built with the MERN Stack. This project is being developed to practice modern software engineering principles, scalable backend architecture, and full-stack development.

## 🚀 Project Goals

* Build a production-ready MERN application
* Learn clean architecture and project organization
* Implement secure authentication and authorization
* Develop scalable REST APIs
* Practice system design concepts
* Follow industry-standard coding practices
* Deploy the application for real-world use

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Redux Toolkit
* React Router
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Bcrypt

### Tools

* Git
* GitHub
* Postman
* MongoDB Atlas
* Nodemon

---

## 📁 Project Structure

```text
mern-commerce/
│
├── client/                 # React frontend
│
├── server/                 # Express backend
│   │
│   ├── controllers/        # Request handlers
│   ├── routes/             # API routes
│   ├── models/             # Database models
│   ├── middleware/         # Custom middleware
│   ├── config/             # Configuration files
│   ├── services/           # Business logic
│   ├── utils/              # Helper functions
│   ├── app.js              # Express app configuration
│   ├── server.js           # Server entry point
│   └── package.json
│
├── docs/                   # Documentation
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone <repository-url>
cd mern-commerce
```

### Backend Setup

```bash
cd server
npm install
```

### Create Environment Variables

Create a `.env` file inside the `server` directory.

Example:

```env
PORT=5000
```

### Start the Development Server

```bash
npm run dev
```

The backend server will start at:

```text
http://localhost:5000
```

---

