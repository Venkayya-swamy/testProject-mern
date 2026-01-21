# 📝 MERN Stack Todo App - Beginner Project

A simple and clean Todo application built with the MERN stack (MongoDB, Express, React, Node.js). Perfect for beginners to learn full-stack development!

## 🎯 What You'll Learn

- Setting up a **React** frontend
- Building a **REST API** with **Express**
- Connecting to **MongoDB** database
- Performing **CRUD operations** (Create, Read, Update, Delete)
- Connecting frontend to backend
- Basic state management in React

## 🚀 Features

- ✅ Create new todos with title and description
- ✅ View all todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Clean and modern UI
- ✅ Responsive design

## 📁 Project Structure

```
beginner-mern-app/
├── backend/
│   ├── controllers/
│   │   └── todoController.js    # Business logic for todos
│   ├── models/
│   │   └── Todo.js              # MongoDB schema/model
│   ├── routes/
│   │   └── todos.js             # API routes
│   ├── .env.example             # Environment variables template
│   ├── package.json
│   └── server.js                # Express server entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js               # Main React component
│   │   ├── App.css              # Styling
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json
│
└── README.md
```

## 🛠️ Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## 📦 Installation & Setup

### 1. Clone or Navigate to the Project

```bash
cd beginner-mern-app
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and configure:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todosdb
```

**Note:** If MongoDB is running on a different port or you're using MongoDB Atlas (cloud), update the `MONGODB_URI` accordingly.

### 4. Install Frontend Dependencies

Open a new terminal window:

```bash
cd frontend
npm install
```

### 5. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Otherwise, navigate to MongoDB bin folder and run:
mongod
```

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

Or if you're using MongoDB Atlas (cloud), make sure you have the correct connection string in your `.env` file.

## 🏃 Running the Application

### Start the Backend Server

In the `backend` directory:

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Start the Frontend

In a **new terminal**, navigate to the `frontend` directory:

```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## 📡 API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get a single todo by ID |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |
| GET | `/api/health` | Health check |

### Example API Requests

**Create a Todo:**
```bash
POST http://localhost:5000/api/todos
Content-Type: application/json

{
  "title": "Learn MERN Stack",
  "description": "Build a todo app"
}
```

**Get All Todos:**
```bash
GET http://localhost:5000/api/todos
```

**Update a Todo:**
```bash
PUT http://localhost:5000/api/todos/:id
Content-Type: application/json

{
  "completed": true
}
```

**Delete a Todo:**
```bash
DELETE http://localhost:5000/api/todos/:id
```

## 🎨 Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling

## 📚 Learning Resources

### Understanding the Code

1. **Backend (`server.js`)**: Sets up Express server, connects to MongoDB, and defines routes
2. **Model (`models/Todo.js`)**: Defines the database schema/structure for todos
3. **Controller (`controllers/todoController.js`)**: Contains the business logic for handling requests
4. **Routes (`routes/todos.js`)**: Maps URL endpoints to controller functions
5. **Frontend (`src/App.js`)**: Main React component that handles UI and API calls

### Key Concepts

- **RESTful API**: Standard way of building web APIs
- **CRUD Operations**: Create, Read, Update, Delete
- **React Hooks**: `useState` for state management, `useEffect` for side effects
- **Async/Await**: Handling asynchronous operations (API calls)

## 🔧 Troubleshooting

### MongoDB Connection Error

If you see "MongoDB connection error":
- Make sure MongoDB is running
- Check your `MONGODB_URI` in the `.env` file
- Verify MongoDB is accessible on the specified port

### Port Already in Use

If port 5000 or 3000 is already in use:
- Backend: Change `PORT` in `.env` file
- Frontend: React will prompt you to use a different port

### CORS Issues

If you see CORS errors, make sure:
- The backend is running
- The frontend is making requests to the correct API URL
- CORS middleware is enabled in `server.js`

## 🚀 Next Steps

Once you understand this project, try adding:

- ✅ User authentication (Login/Register)
- ✅ User-specific todos
- ✅ Todo categories/tags
- ✅ Search and filter functionality
- ✅ Due dates and reminders
- ✅ Drag and drop to reorder todos
- ✅ Dark mode
- ✅ Deploy to cloud (Heroku, Vercel, MongoDB Atlas)

## 📝 License

This project is open source and available for learning purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your learning journey!

---

**Happy Learning! 🎉**

If you have questions or need help, refer to:
- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)

