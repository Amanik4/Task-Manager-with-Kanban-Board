import React from 'react';
import TaskManager from './components/TaskManagerDebug';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <div className="App">
      <ErrorBoundary>
        <TaskManager />
      </ErrorBoundary>
    </div>
  );
}

export default App;