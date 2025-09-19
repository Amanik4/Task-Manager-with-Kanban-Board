import React, { useState } from 'react';
import Task from './Task';
import TaskForm from './TaskForm';

const Column = ({ column, moveTask, onAddTask }) => {
  const [showForm, setShowForm] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId');
    moveTask(taskId, column.id, sourceColumnId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleAddTask = (taskData) => {
    onAddTask(column.id, taskData);
    setShowForm(false);
  };

  return (
    <div 
      className="column"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="column-header">
        <h2>{column.title}</h2>
        <button 
          className="add-task-btn"
          onClick={() => setShowForm(!showForm)}
        >
          +
        </button>
      </div>
      {showForm && (
        <TaskForm onAddTask={handleAddTask} />
      )}
      <div className="tasks">
        {column.tasks.map((task) => (
          <Task key={task.id} task={task} columnId={column.id} />
        ))}
      </div>
    </div>
  );
};

export default Column;