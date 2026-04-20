import React, { useState } from 'react';
import TodoItem from './TodoItem';
import '../styling.css'; // Importing from one level up

function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete Record', completed: true },
    { id: 2, text: 'Submit assignment', completed: false },
    { id: 3, text: 'Prepare for exams', completed: false }
  ]);
  const [text, setText] = useState('');

  const addTask = () => {
    if (!text.trim()) return;
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
    setText('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleCompleted = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="todo-list">
      <h2>My Tasks</h2>
      {tasks.length === 0 ? <p style={{textAlign:'center', color:'#94a3b8'}}>No tasks yet!</p> : null}
      {tasks.map(task => (
        <TodoItem 
          key={task.id} 
          task={task} 
          deleteTask={deleteTask} 
          toggleCompleted={toggleCompleted} 
        />
      ))}
      <div className="input-container">
        <input 
          type="text" 
          placeholder="What needs to be done?"
          value={text} 
          onChange={e => setText(e.target.value)} 
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button className="add-btn" onClick={addTask}>Add</button>
      </div>
    </div>
  );
}

export default TodoList;