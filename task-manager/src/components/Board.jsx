import React from 'react';
import Column from './Column';

const Board = ({ columns, moveTask, onAddTask }) => {
  return (
    <div className="board">
      {columns.map((column) => (
        <Column 
          key={column.id} 
          column={column} 
          moveTask={moveTask} 
          onAddTask={onAddTask}
        />
      ))}
    </div>
  );
};

export default Board;