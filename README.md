# MyNotes for Revision

A full-stack note-taking application designed to help students organize, manage, and revise their study notes.

## Live Demo

**Frontend:** https://mynotemaker-4n0ii1tuc-sagar-b3a7.vercel.app/login

**Backend:** https://mynotemaker-api.onrender.com

## Features

- User registration and login
- JWT-based authentication
- Secure password hashing
- Create, view, edit and delete notes
- Search notes by title and content
- Organize notes using categories
- User-specific note management
- Profile viewing and editing
- Responsive user interface

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS Modules
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

**Deployment**
- Vercel: Frontend
- Render: Backend
- MongoDB Atlas: Database

## Project Structure

```text
MyNoteMaker/
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   ├── config.mjs
│   └── index.mjs
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   └── pages/
│   ├── vercel.json
│   └── package.json
│
└── README.md
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/sagar1914-1/MyNoteMaker.git
cd MyNoteMaker
```

### 2. Start the backend

```bash
cd backend
npm install
node index.mjs
```

Configure the backend environment variables in `backend/.env`:

- `mongodb`
- `secretToken`

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Learning Outcomes

This project demonstrates practical experience with full-stack development, REST API integration, authentication, database operations, frontend-backend communication and cloud deployment.

## Author

Developed as a full-stack web development project.

**GitHub:** https://github.com/sagar1914-1
