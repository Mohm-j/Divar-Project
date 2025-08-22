# Divar Clone Project 🏠📱

A React-based clone of **Divar** , built with **React 19**, **Vite**, and **React Query** for data fetching.  
This project includes authentication with OTP, post management, category management, and an admin dashboard.

---

## 🚀 Features

- **Authentication** with OTP (Send & Verify codes)
- **CRUD for Posts**
  - Create a new post (with image upload)
  - View all posts (public & user dashboard)
  - Delete user/admin posts
  - Post details page
- **Category Management**
  - Add new categories
  - List all categories
  - Delete categories
- **Filtering by Category** with sidebar
- **Protected Routes** for User Dashboard & Admin Panel
- **Auto Token Refresh** with Axios interceptors
- **Form Validation** with `react-hook-form` + `yup`
- **Notifications** using `react-toastify`

---

## 🛠️ Tech Stack

- **React 19**
- **Vite 7**
- **React Router v7**
- **React Query v5**
- **Axios**
- **React Hook Form** + **Yup**
- **React Toastify**
- **CSS Modules**

---

## 📦 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Mohm-j/Divar-Project.git
cd Divar-Project
npm install
```

---

## ▶️ Development

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 🔑 Environment Variables

Create a `.env` file in the root of your project:

```bash
VITE_BASE_URL=http://localhost:5000/api/
```

---

## 📂 Project Structure

```
src/
├── components/       # Reusable components
│   ├── templates/    # Main templates (AddPost, PostList, Category, etc.)
│   ├── modules/      # Loader, UI helpers
├── configs/          # Axios API setup, react-query config
├── layout/           # Layout wrapper
├── pages/            # Page-level components (Homepage, Admin, Dashboard, etc.)
├── router/           # App routing
├── services/         # API services (auth, user, admin, token)
├── utils/            # Helpers (cookie, numbers)
├── validation/       # Yup validation schemas
└── App.jsx
```

---

## 📌 Main Components

- **Authentication**
  - `SendOtpForm` → request OTP
  - `CheckOtpForm` → verify OTP
- **Posts**
  - `AddPost` → create a new post
  - `PostList` → user’s posts
  - `AllPostList` → admin all posts
  - `PostDetailPage` → view single post
- **Categories**
  - `CategoryForm` → add new category
  - `CategoryList` → list & delete categories
- **UI**
  - `Sidebar` → filter posts by category
  - `Main` → main listing
  - `Loader` → loading state

---

## 🔒 Authentication Flow

1. User enters phone number → `SendOtpForm`
2. Backend sends OTP code
3. User submits OTP → `CheckOtpForm`
4. Tokens are saved in cookies (`accessToken`, `refreshToken`)
5. Axios interceptors handle **auto-refresh tokens**

---

## 🔑 Admin Access

To access the **Admin Panel**, please log in using the following phone number:

```
09189990099
```

## 👨‍💻 Author

Developed by [GitHub Profile](https://github.com/Mohm-j)
Inspired by [Divar](https://divar.ir).
