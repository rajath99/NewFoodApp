// src/main.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // create a base CSS file (below)

createRoot(document.getElementById('root')).render(<App/>);
