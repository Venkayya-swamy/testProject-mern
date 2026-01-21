import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TodosTablePage from './TodosTablePage';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function HomePage({ apiUrl }) {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${apiUrl}/todos`);
      setTodos(response.data.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch todos. Make sure the backend is running.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Create a new todo
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Please enter a title');
      return;
    }

    if (!description.trim()) {
      setError('Please enter a description');
      return;
    }

    try {
      console.log("API_URL", apiUrl);
      setLoading(true);
      const response = await axios.post(`${apiUrl}/todos`, {
        title: title.trim(),
        priority: priority.trim(),
        description: description.trim(),
      });
      
      setTodos([response.data.data, ...todos]);
      setTitle('');
      setPriority('');
      setDescription('');
      setError('');
    } catch (err) {
      setError('Failed to create todo');
      console.error('Error creating todo:', err);
    } finally {
      setLoading(false);
    }
  };

  // Toggle todo completion status
  const toggleTodo = async (id, currentStatus) => {
    try {
      setLoading(true);
      const response = await axios.put(`${apiUrl}/todos/${id}`, {
        completed: !currentStatus,
      });
      
      setTodos(todos.map(todo => 
        todo._id === id ? response.data.data : todo
      ));
      setError('');
    } catch (err) {
      setError('Failed to update todo');
      console.error('Error updating todo:', err);
    } finally {
      setLoading(false);
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    try {
      setLoading(true);
      await axios.delete(`${apiUrl}/todos/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete todo');
      console.error('Error deleting todo:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📝 Todo App</h1>
        <p>MERN Stack Beginner Project</p>
      </header>

      <div className="todo-container">
        <div className="top-actions">
          <Link to="/todos-table" className="btn btn-secondary">
            View Todos Table
          </Link>
        </div>

        {/* Todo Form */}
        <form onSubmit={handleSubmit} className="todo-form">
          <h2>Add New Todo</h2>
          
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter todo title..."
              disabled={loading}
            />
          </div>

            <div className="form-group select">
               <label htmlFor="priority">Priority *</label>
              <select
               id="priority"
              value={priority}
                onChange={(e) => setPriority(e.target.value)}
              disabled={loading}
                >
                <option value="">Select priority</option>
              <option value="low">Low</option>
                <option value="medium">Medium</option>
               <option value="high">High</option>
                </select>
               </div>


          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter todo description..."
              rows="3"
              disabled={loading}
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Adding...' : 'Add Todo'}
          </button>
        </form>

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Todos List */}
        <div className="todos-list">
          <h2>Your Todos ({todos.length})</h2>
          
          {loading && todos.length === 0 ? (
            <div className="loading">Loading todos...</div>
          ) : todos.length === 0 ? (
            <div className="empty-state">
              <p>No todos yet. Add one above to get started! 🎉</p>
            </div>
          ) : (
            <div className="todos">
              {todos.map((todo) => (
                <div key={todo._id} className={`todo-card ${todo.completed ? 'completed' : ''}`}>
                  <div className="todo-content">
                    <h3 className={todo.completed ? 'strikethrough' : ''}>
                      {todo.title}
                    </h3>
                    {todo.description && (
                      <p className={todo.completed ? 'strikethrough' : ''}>
                        {todo.description}
                      </p>
                    )}
                    <small className="todo-date">
                      Created: {new Date(todo.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  
                  <div className="todo-actions">
                    <button
                      onClick={() => toggleTodo(todo._id, todo.completed)}
                      className={`btn btn-toggle ${todo.completed ? 'completed' : ''}`}
                      disabled={loading}
                    >
                      {todo.completed ? '✓ Done' : 'Mark Done'}
                    </button>
                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className="btn btn-delete"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage apiUrl={API_URL} />} />
        <Route path="/todos-table" element={<TodosTablePage apiUrl={API_URL} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

