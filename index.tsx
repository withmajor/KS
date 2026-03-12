
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Global error handler for tablet debugging
window.onerror = function(message, source, lineno, colno, error) {
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `<div style="padding: 20px; color: red; font-family: sans-serif;">
      <h1 style="font-size: 18px;">오류가 발생했습니다</h1>
      <p style="font-size: 14px;">${message}</p>
      <pre style="font-size: 10px; background: #eee; padding: 10px;">${error?.stack || ''}</pre>
    </div>`;
  }
  return false;
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
