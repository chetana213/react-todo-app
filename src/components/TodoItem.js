import React from 'react';

function TodoItem({ task, deleteTask, toggleCompleted }) {
  return (
    <div className="todo-item">
      <input 
        type="checkbox" 
        checked={task.completed} 
        onChange={() => toggleCompleted(task.id)} 
      />
      <p className={task.completed ? 'completed-text' : ''}>
        {task.text}
      </p>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        ✕
      </button>
    </div>
  );
}

export default TodoItem;