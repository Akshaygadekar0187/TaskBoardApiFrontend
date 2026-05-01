# 🎨 Task Board UI (React)

A frontend application for managing projects and tasks using a clean and interactive interface.

Built with:

* React 
---


## 🏗️ Tech Stack

* React (Functional Components + Hooks)
---

## 📦 Prerequisites

* Node.js (v18+ recommended)
* npm or yarn
* Backend API running

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-frontend-repo-url>
cd task-board-ui
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Configure API URL

Create a `.env` file in root:

```env
REACT_API_BASE_URL=https://localhost:5001/api
```

👉 This connects frontend to backend

---

### 4️⃣ Run Application

```bash
npm run dev
```

App will run on:

```
http://localhost:5173
```

---

## 📂 Project Structure

```
src/
├── components/
├── pages/
├── hooks/
├── context/
├── services/
├── App.jsx
```

---

## 🔗 API Integration

All API calls are handled via Axios:

```javascript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
});
```

---

## 🧠 Key Concepts Used

* Custom Hook (`useApi`) for API handling
* React Context for global state
* Routing using React Router
* Environment-based configuration

---

## ⚠️ Notes

* Backend must be running before frontend
* Ensure CORS is enabled in backend
* Restart app after updating `.env`

---

## 👨‍💻 Author

Akshay

---

## 📄 License

This project is for learning purposes.
