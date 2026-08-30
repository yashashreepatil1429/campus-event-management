// index.js - Entry point of the React application
// React 18 uses createRoot instead of ReactDOM.render

import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap CSS — must be imported before your custom CSS
import 'bootstrap/dist/css/bootstrap.min.css';

// Bootstrap JS bundle (includes Popper for dropdowns, modals etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Global custom styles
import './index.css';

import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
