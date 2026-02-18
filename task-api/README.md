# Task Management API

A simple RESTful Task Management API built with Node.js and Express.js.  
This project demonstrates JavaScript fundamentals, ES6+ features, and basic REST API implementation.

---

## 🚀 Features

- In-memory task storage (no database required)
- Auto-incrementing task IDs
- Create, Read, Update, Delete (CRUD) operations
- Filter tasks by status using query parameters
- Proper HTTP status codes and error handling
- Built using modern ES6+ JavaScript features

---

## 📁 Project Structure

```
task-api/
├── package.json
├── .gitignore
├── README.md
└── server.js
```

---

Server will run at:

```
http://localhost:3000
```

---

## 📌 API Endpoints

### 1️⃣ Get All Tasks

**GET** `/tasks`

**GET** `/tasks/:id`

**POST** `/tasks`

**PUT** `/tasks/:id`

**DELETE** `/tasks/:id`

## ⚙️ Technologies Used

- Node.js
- Express.js
- JavaScript (ES6+)

---

## 📌 HTTP Status Codes Used

| Status Code | Description |
|------------|------------|
| 200 | Successful GET, PUT, DELETE |
| 201 | Resource Created |
| 400 | Bad Request (missing required fields) |
| 404 | Task Not Found |
| 500 | Server Error |

## 👨‍💻 Author

Alejandro Esteban Mora Echeverry  
MID Term.