# 🔗 MERN URL Shortener

A full-stack **MERN (MongoDB, Express, React, Node.js)** application
that allows users to shorten long URLs, manage them via a dashboard, and
redirect seamlessly.\
Styled with **TailwindCSS** for a modern and responsive UI.

---

## 🚀 Features

- Shorten long URLs into easy-to-share short links
- Redirect to original links using the shortened ID
- User authentication (**Login / Signup** forms included)
- Dashboard to view and manage shortened URLs
- Responsive design with TailwindCSS
- RESTful API with Express.js and MongoDB

---

## 🛠️ Tech Stack

- **Frontend**: React, React Router, TailwindCSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: TailwindCSS

---

## 📂 Project Structure

    📦 mern-url-shortener
     ┣ 📂 backend
     ┃ ┣ 📂 models       # Mongoose schemas
     ┃ ┣ 📂 routes       # Express routes (auth, url)
     ┃ ┣ 📂 controllers  # Logic for APIs
     ┃ ┣ index.js       # Entry point for backend
     ┃ ┗ config/db.js    # MongoDB connection
     ┃
     ┣ 📂 frontend
     ┃ ┣ 📂 src
     ┃ ┃ ┣ 📂 components # Reusable UI components
     ┃ ┃ ┣ 📂 pages      # Login, Signup, Dashboard, GenerateURL
     ┃ ┃ ┣ App.js
     ┃ ┃ ┗ main.jsx
     ┃ ┗ tailwind.config.js
     ┃
     ┣ .gitignore
     ┣ package.json
     ┣ README.md
     ┗ LICENSE

---

## ⚙️ Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/mern-url-shortener.git
cd mern-url-shortener
```

### 2️⃣ Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend` with:

```env
MONGO_URI=mongodb://localhost:27017/urlshortener
PORT=3000
JWT_SECRET=your_jwt_secret
BASE_URL=http://localhost:3000
```

Start backend server:

```bash
npm start
```

### 3️⃣ Frontend setup

```bash
cd ../frontend
npm install
npm run dev
```

The app will be running at:\
👉 Frontend: `http://localhost:5173`\
👉 Backend: `http://localhost:3000`

---

## 📌 API Endpoints

### URL Routes

Method Endpoint Description

---

POST `/api/url` Shorten a new URL
GET `/api/url/:id` Redirect to original URL
GET `/api/url` Get all URLs (user-specific)

### Auth Routes

Method Endpoint Description

---

POST `/api/auth/signup` Register new user
POST `/api/auth/login` Login user

---

## 📸 Screenshots

### 🔹 Home (Generate URL)

![Home](https://via.placeholder.com/800x400?text=Generate+URL+Form)

### 🔹 Login

![Login](https://via.placeholder.com/800x400?text=Login+Form)

### 🔹 Dashboard

![Dashboard](https://via.placeholder.com/800x400?text=Dashboard+View)

---

## 🤝 Contributing

1.  Fork the repo 🍴\
2.  Create a feature branch 🌱\
3.  Commit your changes 💡\
4.  Open a pull request 🚀

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

Built with ❤️ by Zayn Raza (https://github.com/your-username)
