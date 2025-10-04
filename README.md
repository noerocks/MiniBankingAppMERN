# MiniBankingAppMERN

A simple **MERN** (MongoDB, Express, React, Node.js) banking application.  
This project demonstrates a full‑stack banking app setup with basic account operations.

---

## 📂 Project Structure

```
MiniBankingAppMERN/
│
├── backend/              # Express + Node.js API backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── server.js
│   └── (other config & utility files)
│
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.jsx
│   └── public/
│
├── .gitignore
└── README.md
```

---

## 🛠️ Features

- User registration & authentication  
- View account balance  
- Deposit / withdraw funds  
- Transaction history  
- (Optionally) Transfer between accounts  
- Basic UI with React for client side  

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+ recommended)  
- npm or yarn  
- MongoDB (local or cloud, e.g. MongoDB Atlas)  

### Installation

1. **Clone the repo**

   ```bash
   git clone https://github.com/noerocks/MiniBankingAppMERN.git
   cd MiniBankingAppMERN
   ```

2. **Backend setup**

   ```bash
   cd backend
   npm install
   ```

   Create a `.env` file in `backend` containing (example):

   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=some_secret_key
   ```

   Then run:

   ```bash
   npm run dev
   ```

   This should start your backend API on `http://localhost:5000`.

3. **Frontend setup**

   ```bash
   cd ../frontend
   npm install
   npm start
   ```

   This typically launches the React app at `http://localhost:3000`.

4. **Use the app**

   - Visit `http://localhost:3000` to use the frontend.  
   - The React client will make API calls to the backend to register, login, view balance, etc.

---

## 🧪 Testing

*(If you have tests set up — add instructions; if not, you can plan to add this later)*  
E.g.:

```bash
cd backend
npm test

cd ../frontend
npm test
```

---

## 📦 Scripts

In **backend/package.json** you might have:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

In **frontend/package.json**:

```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build"
}
```

---

## 💡 Tips & Improvements (Future work)

- Better error handling & validation  
- Password reset / email verification  
- Role-based access (admin, user)  
- Logging & request tracing  
- Deploy to cloud (Heroku, Vercel, AWS)  
- Add UI improvements and responsive design  

---

## 👥 Contributors

- **Noe Villamor (@noerocks)**  

---

## 📄 License

```
MIT © 2025 Noe Villamor
```

---

## ✨ Acknowledgments

- MERN tutorials & boilerplates  
- Open source libraries used (Express, Mongoose, React, etc.)
