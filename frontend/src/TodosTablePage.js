import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function TodosTablePage({ apiUrl }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${apiUrl}/todos`);
      setTodos(response.data.data || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch todos. Make sure the backend is running.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = useMemo(() => todos, [todos]);

  return (
    <div className="App">
      <header className="app-header">
        <h1>📝 Todos (Table)</h1>
        <p>Tabular view of all todos</p>
      </header>

      <div className="todo-container">
        <div className="top-actions">
          <Link to="/" className="btn btn-secondary">
            ← Back to Cards
          </Link>
          <button className="btn btn-outline" onClick={fetchTodos} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading && rows.length === 0 ? (
          <div className="loading">Loading todos...</div>
        ) : rows.length === 0 ? (
          <div className="empty-state">
            <p>No todos yet. Go back and add one.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="todos-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t._id} className={t.completed ? 'row-completed' : ''}>
                    <td>{t.title}</td>
                    <td className="cell-capitalize">{t.priority}</td>
                    <td className="cell-wrap">{t.description}</td>
                    <td>{t.completed ? 'Done' : 'Pending'}</td>
                    <td>{t.createdAt ? new Date(t.createdAt).toLocaleDateString() : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

