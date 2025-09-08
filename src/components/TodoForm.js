import React, { useState, useEffect } from 'react';

function TodoForm({ addTask, editTask, editing }) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (editing) setText(editing.text);
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    editing ? editTask({ ...editing, text }) : addTask(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button type="submit">{editing ? 'Update' : 'Add'}</button>
    </form>
  );
}

export default TodoForm;