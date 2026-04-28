import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import { ThemeProvider }   from './context/ThemeContext';
import { StudentProvider } from './context/StudentContext';

// Both providers wrap App so ALL child components can use
// useTheme() and useStudents() anywhere in the tree.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <StudentProvider>
        <App />
      </StudentProvider>
    </ThemeProvider>
  </React.StrictMode>
);