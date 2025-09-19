import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Log when the application starts
console.log('Task Manager application starting...');

// Get the root element
const rootElement = document.getElementById('root');

if (rootElement) {
  console.log('Root element found, rendering application...');
  
  // Create the root and render the app
  const root = createRoot(rootElement);
  
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  
  console.log('Application rendered successfully');
} else {
  console.error('Root element not found!');
}