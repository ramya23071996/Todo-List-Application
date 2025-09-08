import React from 'react';

function TodoItem({ task, toggleComplete, confirmDelete, startEdit }) {
  return (
    <li className={task.completed ? 'completed' : ''}>
      <span onClick={() => toggleComplete(task.id)}>{task.text}</span>
      <button onClick={() => startEdit(task)}>✏️</button>
      <button onClick={() => confirmDelete(task.id)}>🗑️</button>
    </li>
  );
}

export default TodoItem;