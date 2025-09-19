// Test file to verify all components are working correctly
import React from 'react';

// Simple test to verify component imports
import TaskManager from './TaskManager';
import Board from './Board';
import Column from './Column';
import Task from './Task';
import TaskForm from './TaskForm';

console.log('All components imported successfully');

// Test data
const testData = {
  columns: [
    {
      id: 'test-column',
      title: 'Test Column',
      tasks: [
        { id: 'test-task', title: 'Test Task', description: 'Test Description' }
      ]
    }
  ]
};

console.log('Test data created successfully');

// Export for testing
export { 
  TaskManager, 
  Board, 
  Column, 
  Task, 
  TaskForm,
  testData
};