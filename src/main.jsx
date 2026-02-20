// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// REMOVED <React.StrictMode> wrapper — fixes Leaflet double-init
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)