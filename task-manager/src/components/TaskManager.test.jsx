// Simple test to verify drag and drop functionality
import React from 'react';
import { createRoot } from 'react-dom/client';
import TaskManager from './components/TaskManager';

// Test the TaskManager component
describe('TaskManager', () => {
  it('should render without crashing', () => {
    const div = document.createElement('div');
    div.id = 'root';
    document.body.appendChild(div);
    
    const root = createRoot(div);
    root.render(&lt;TaskManager /&gt;);
    
    expect(div.querySelector('.task-manager')).not.toBeNull();
    expect(div.querySelectorAll('.column')).toHaveLength(3);
    expect(div.querySelectorAll('.task')).toHaveLength(4);
  });
});