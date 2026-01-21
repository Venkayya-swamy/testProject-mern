# 🚀 How to Run the MERN Todo App

## Step-by-Step Instructions

### Step 1: Check Prerequisites

First, make sure you have Node.js and MongoDB installed:

```bash
# Check Node.js (should show v14 or higher)
node --version

# Check npm (comes with Node.js)
npm --version

# Check if MongoDB is installed
mongod --version
```

**If you don't have Node.js:** Download from [nodejs.org](https://nodejs.org/)

**If you don't have MongoDB:** 
- **Option A (Recommended for beginners):** Use MongoDB Atlas (cloud, free tier): https://www.mongodb.com/cloud/atlas
- **Option B:** Install locally: https://www.mongodb.com/try/download/community

---

### Step 2: Navigate to Project

```bash
c
```

---

### Step 3: Setup Backend

#### 3.1 Install Backend Dependencies

```bash
cd backend
npm install
```

This will install all required packages (express, mongoose, cors, etc.)

#### 3.2 Create Environment File

Create a `.env` file in the `backend` directory:

```bash
# On macOS/Linux
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todosdb
EOF
```

Or manually create the file and add:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todosdb
```

**If using MongoDB Atlas (cloud):**
Replace `MONGODB_URI` with your Atlas connection string, like:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todosdb
```

#### 3.3 Start MongoDB (if using local MongoDB)

**On macOS with Homebrew:**
```bash
brew services start mongodb-community
```

**Or start manually:**
```bash
mongod
```

**If using MongoDB Atlas:** Skip this step, your database is in the cloud!

#### 3.4 Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server is running on port 5000
```

**Keep this terminal open!** The backend needs to keep running.

---

### Step 4: Setup Frontend (New Terminal)

Open a **NEW terminal window** (keep backend running in the first terminal).

#### 4.1 Navigate to Frontend

```bash
cd beginner-mern-app/frontend
```

#### 4.2 Install Frontend Dependencies

```bash
npm install
```

This will install React, Axios, and other dependencies.

#### 4.3 Start React App

```bash
npm start
```

This will:
- Start the React development server
- Automatically open your browser at `http://localhost:3000`
- Show the Todo app interface

---

### Step 5: Use the App! 🎉

You should now see the Todo app in your browser. Try:
- ✅ Adding a new todo
- ✅ Marking todos as complete
- ✅ Deleting todos

---

## Quick Command Summary

**Terminal 1 (Backend):**
```bash
cd beginner-mern-app/backend
npm install
# Create .env file (see Step 3.2)
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd beginner-mern-app/frontend
npm install
npm start
```

---

## Troubleshooting

### Backend Issues

**"MongoDB connection error"**
- Make sure MongoDB is running (if local) or check your Atlas connection string
- Verify `.env` file exists and has correct `MONGODB_URI`

**"Port 5000 already in use"**
- Change `PORT=5001` in `.env` file
- Update frontend API URL in `src/App.js`: `http://localhost:5001/api`

**"Cannot find module" errors**
- Make sure you ran `npm install` in the backend directory
- Delete `node_modules` and run `npm install` again

### Frontend Issues

**"Cannot connect to backend"**
- Make sure backend is running on port 5000
- Check browser console for errors
- Verify `API_URL` in `src/App.js` matches your backend port

**"Port 3000 already in use"**
- React will ask if you want to use a different port (press Y)
- Or stop the other process using port 3000

**Blank page or errors**
- Check browser console (F12)
- Make sure backend is running
- Verify all dependencies installed correctly

### MongoDB Issues

**MongoDB not starting locally:**
```bash
# Check if MongoDB is running
brew services list  # macOS

# Start MongoDB
brew services start mongodb-community  # macOS
# or
sudo systemctl start mongod  # Linux
```

**Using MongoDB Atlas instead:**
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster (free tier)
3. Get connection string
4. Update `.env` file with Atlas connection string
5. Make sure to replace `<password>` and `<username>` in the connection string

---

## Stopping the Application

To stop the application:
1. In the **frontend terminal**: Press `Ctrl + C`
2. In the **backend terminal**: Press `Ctrl + C`
3. (If using local MongoDB): Stop MongoDB with `brew services stop mongodb-community` or `Ctrl + C` if started manually

---

## Next Steps

Once it's running:
1. Try creating, updating, and deleting todos
2. Check the browser developer tools (F12) to see API calls
3. Explore the code to understand how it works
4. Read the main README.md for learning resources

Happy coding! 🚀

