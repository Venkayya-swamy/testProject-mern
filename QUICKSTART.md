# 🚀 Quick Start Guide

Get your MERN Todo App running in 5 minutes!

## Prerequisites Check

- ✅ Node.js installed? Run: `node --version` (should be v14+)
- ✅ MongoDB installed? Run: `mongod --version`
- ✅ MongoDB running? Check if it's running on your system

## Setup Steps

### 1. Backend Setup (Terminal 1)

```bash
cd beginner-mern-app/backend
npm install
```

Create `.env` file:
```bash
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/todosdb" > .env
```

Start the backend:
```bash
npm run dev
```

You should see: `✅ Connected to MongoDB` and `🚀 Server is running on port 5000`

### 2. Frontend Setup (Terminal 2)

Open a **new terminal window**:

```bash
cd beginner-mern-app/frontend
npm install
npm start
```

The browser should open automatically at `http://localhost:3000`

## That's it! 🎉

Your Todo app should now be running. Try creating a todo item!

## Troubleshooting

**Backend won't start?**
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify your `.env` file exists

**Frontend can't connect to backend?**
- Make sure backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in backend

**MongoDB connection error?**
- Start MongoDB: `mongod` (or use your system's service manager)
- Check MongoDB URI in `.env` file
- For MongoDB Atlas: Update the connection string

