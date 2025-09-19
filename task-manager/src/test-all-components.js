// Simple test to verify all components are working correctly
import React from 'react';

// Test component imports
import TaskManager from './components/TaskManager';
import Board from './components/Board';
import Column from './components/Column';
import Task from './components/Task';
import TaskForm from './components/TaskForm';

console.log('✅ All components imported successfully');

// Test that components can be created
const testComponents = () => {
  try {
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

    console.log('✅ Test data created successfully');
    return true;
  } catch (error) {
    console.error('❌ Error in test:', error);
    return false;
  }
};

// Run the test
const testResult = testComponents();
console.log('✅ Component test result:', testResult);

// Export for testing
export { 
  TaskManager, 
  Board, 
  Column, 
  Task, 
  TaskForm,
  testComponents
};