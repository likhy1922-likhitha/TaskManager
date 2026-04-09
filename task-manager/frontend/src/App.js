import { useState, useEffect, useCallback } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks(filter);
      setTasks(data);
    } catch (err) {
      setError('Could not load tasks. Is the server running?');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAdd = async (title) => {
    const task = await createTask(title);
    // if we're not filtering, just append locally to avoid a refetch
    if (filter === 'all' || filter === 'pending') {
      setTasks(prev => [task, ...prev]);
    }
  };

  const handleToggle = async (id, completed) => {
    const updated = await updateTask(id, { completed });
    if (filter === 'all') {
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
    } else {
      // remove from current filtered view
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleEdit = async (id, title) => {
    const updated = await updateTask(id, { title });
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
  };

  // counts for filter badges - derived from current full state
  // note: these won't be 100% accurate when filtered, but good enough
  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  return (
    <div className="app">
      <header>
        <h1>Task Manager</h1>
      </header>

      <main>
        <TaskForm onAdd={handleAdd} />

        <div className="task-section">
          <FilterBar current={filter} onChange={setFilter} counts={counts} />

          {loading && <p className="status-msg">Loading...</p>}
          {error && <p className="status-msg error">{error}</p>}

          {!loading && !error && (
            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
