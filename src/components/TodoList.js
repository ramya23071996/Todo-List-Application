import React, { useState } from 'react';
import TodoItem from './TodoItem';
import FilterBar from './FilterBar';

function TodoList({ tasks, setTasks, startEdit }) {
  const [filter, setFilter] = useState('all');

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const confirmDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const filtered = tasks.filter(t =>
    filter === 'all' ? true :
    filter === 'active' ? !t.completed :
    t.completed
  );

  return (
    <div>
      <FilterBar filter={filter} setFilter={setFilter} />
      <ul>
        {filtered.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            confirmDelete={confirmDelete}
            startEdit={startEdit}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;