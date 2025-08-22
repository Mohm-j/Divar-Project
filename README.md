# 📦 Divar Project

A full-stack **warehouse management system** built with **React + Vite (frontend)** and **Node.js + Express (backend)**.  
It includes authentication, API documentation with Swagger, and a clean frontend powered by React Query.

---

## 🚀 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Mohm-j/Divar-Project.git
cd Divar-Project

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

---

## ⚙️ Scripts

From project root:

```bash
# Start both frontend and backend
npm start
```

Frontend:

```bash
cd frontend
npm run dev
```

Backend:

```bash
cd backend
npm start
```

---

## 🌐 URLs

- **Backend API** → [http://localhost:3400](http://localhost:3400)
- **Frontend** → [http://localhost:5173](http://localhost:5173)
- **Swagger API Docs** → [http://localhost:3400/swagger](http://localhost:3400/swagger)

---

## ✨ Features

### 🔹 Frontend

- React 19 + Vite 7
- React Router v7
- React Query v5 (data fetching & caching)
- React Hook Form + Yup (form validation)
- React Toastify (notifications)
- CSS Modules

### 🔹 Backend

- Node.js + Express
- JWT Authentication (access & refresh tokens)
- Bcrypt (password hashing)
- Swagger (API documentation)
- Modular structure (routes, controllers, services)

---

## 📂 Project Structure

```
warehouse-project/
├── frontend/      # React + Vite app
├── backend/       # Express API
├── package.json   # Root config
└── README.md      # This file
```

---

## 🔒 Authentication Flow

1. User registers/logs in.
2. Server generates **JWT tokens** (access + refresh).
3. Access token used for API calls.
4. Refresh token regenerates expired tokens.

---

## 🛠️ Development Notes

- Keep `.env` files for both `frontend` and `backend`.
- Use Swagger (`/swagger`) to test backend endpoints.
- For production build:

```bash
cd frontend && npm run build
```

---

## 🔑 Admin Access

To access the **Admin Panel**, please log in using the following phone number:

```
09189990099
```

## 👨‍💻 Author

Developed by [GitHub Profile](https://github.com/Mohm-j)
