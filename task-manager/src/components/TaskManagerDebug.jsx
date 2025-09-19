import React, { useState, useEffect } from 'react';
import Board from './Board';

const initialData = {
  columns: [
    {
      id: 'todo',
      title: 'To Do',
      tasks: [
        { id: '1', title: 'Task 1', description: 'Description for task 1' },
        { id: '2', title: 'Task 2', description: 'Description for task 2' },
      ],
    },
    {
      id: 'inprogress',
      title: 'In Progress',
      tasks: [
        { id: '3', title: 'Task 3', description: 'Description for task 3' },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      tasks: [
        { id: '4', title: 'Task 4', description: 'Description for task 4' },
      ],
    },
  ],
};

const TaskManager = () => {
  const [data, setData] = useState(initialData);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('TaskManager mounted with data:', data);
  }, []);

  const moveTask = (taskId, newColumnId, sourceColumnId) => {
    try {
      console.log('Moving task:', { taskId, newColumnId, sourceColumnId });
      
      // Create a deep copy of the data
      const newData = JSON.parse(JSON.stringify(data));
      
      // Find the task and its current column
      let taskToMove = null;
      let actualSourceColumnId = sourceColumnId;
      
      // If sourceColumnId is not provided, find it
      if (!actualSourceColumnId) {
        for (const column of newData.columns) {
          const taskIndex = column.tasks.findIndex(task => task.id === taskId);
          if (taskIndex !== -1) {
            taskToMove = column.tasks[taskIndex];
            actualSourceColumnId = column.id;
            // Remove task from source column
            column.tasks.splice(taskIndex, 1);
            break;
          }
        }
      } else {
        // If sourceColumnId is provided, remove task from that column
        const sourceColumn = newData.columns.find(col => col.id === actualSourceColumnId);
        if (sourceColumn) {
          const taskIndex = sourceColumn.tasks.findIndex(task => task.id === taskId);
          if (taskIndex !== -1) {
            taskToMove = sourceColumn.tasks[taskIndex];
            sourceColumn.tasks.splice(taskIndex, 1);
          }
        }
      }
      
      // Add task to destination column
      if (taskToMove && actualSourceColumnId !== newColumnId) {
        const destColumn = newData.columns.find(column => column.id === newColumnId);
        if (destColumn) {
          destColumn.tasks.push(taskToMove);
          setData(newData);
          console.log('Task moved successfully');
        }
      }
    } catch (err) {
      console.error('Error moving task:', err);
      setError('Failed to move task: ' + err.message);
    }
  };

  const addTask = (columnId, taskData) => {
    try {
      console.log('Adding task to column:', { columnId, taskData });
      const newData = JSON.parse(JSON.stringify(data));
      const column = newData.columns.find(col => col.id === columnId);
      
      if (column) {
        const newTask = {
          id: Date.now().toString(),
          ...taskData
        };
        column.tasks.push(newTask);
        setData(newData);
        console.log('Task added successfully');
      }
    } catch (err) {
      console.error('Error adding task:', err);
      setError('Failed to add task: ' + err.message);
    }
  };

  return (
    <div className="task-manager">
      <h1>Task Manager with Kanban Board</h1>
      {error && (
        <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '10px', borderRadius: '4px', margin: '10px 0' }}>
          Error: {error}
        </div>
      )}
      <Board 
        columns={data.columns} 
        moveTask={moveTask} 
        onAddTask={addTask}
      />
    </div>
  );
};

export default TaskManager;