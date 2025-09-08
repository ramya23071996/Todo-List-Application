import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import useLocalStorage from './hooks/useLocalStorage';
import './styles.css';

function App() {
  const [tasks, setTasks] = useLocalStorage('todoTasks', []);
  const [editing, setEditing] = useState(null);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  const editTask = (updated) => {
    setTasks(tasks.map(t => t.id === updated.id ? updated : t));
    setEditing(null);
  };

  const startEdit = (task) => setEditing(task);

  return (
    <div className="app">
      <h1>✅ Ramya’s Todo List</h1>
      <TodoForm addTask={addTask} editTask={editTask} editing={editing} />
      <TodoList tasks={tasks} setTasks={setTasks} startEdit={startEdit} />
    </div>
  );
}

export default App;