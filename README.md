 # 📝 MicroNotes

A simple and responsive MERN Stack Notes application that allows users to create and view notes using a React frontend and an Express.js backend.

---

## 🚀 Features

- ✨ Create new notes
- 📋 View all notes
- 🕒 Automatically stores creation date and time
- 🌐 REST API using Express.js
- ⚛️ React frontend with Hooks
- 🎨 Responsive and modern UI
- 🔄 Fetch API for client-server communication

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- CSS3
- JavaScript (ES6)

### Backend
- Node.js
- Express.js
- CORS

---

## 📁 Project Structure

```
MICRONOTES
│
├── Client
│   └── MicroNotes
│       ├── src
│       ├── public
│       ├── package.json
│       └── vite.config.js
│
├── Server
│   ├── server.js
│   └── package.json
│
├── warmup.js
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
```

---

### 2️⃣ Install Frontend Dependencies

```bash
cd Client/MicroNotes
npm install
```

---

### 3️⃣ Install Backend Dependencies

```bash
cd ../../Server
npm install
```

---

## ▶️ Run the Project

### Start Backend

```bash
cd Server
node server.js
```

Backend will run at:

```
http://localhost:5000/api/notes
```

---

### Start Frontend

```bash
cd Client/MicroNotes
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

(or another available Vite port)

---

## 📌 API Endpoints

### Get All Notes

```
GET /api/notes
```

Returns all available notes.

---

### Add New Note

```
POST /api/notes
```

Request Body

```json
{
  "title": "Shopping",
  "content": "Buy milk"
}
```

---

### Delete Note

```
DELETE /api/notes/:id
```

Deletes a note by its ID.

---

## 📸 Screenshots

### Home Page

![MicroNotes Home Page](<Screenshot 2026-08-04 134713.png>)

---

## 📚 Concepts Used

- React Components
- React Hooks (`useState`, `useEffect`)
- Fetch API
- Async/Await
- Express Routing
- REST API
- JSON
- CSS Styling

---

## 🎯 Learning Outcomes

Through this project, I learned:

- Building REST APIs with Express.js
- Connecting a React frontend with a backend server
- Managing application state using React Hooks
- Handling asynchronous requests using Fetch API
- Creating a responsive user interface
- Organizing a full-stack project structure

---

## 👩‍💻 Author

**Nandini Gupta**

B.Tech Computer Science Engineering

MERN Stack Learner

---

⭐ Thank you for visiting this project!