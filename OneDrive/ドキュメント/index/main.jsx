import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Safety net: Intercept unhandled exceptions to prevent blank white screen
window.addEventListener('error', (event) => {
    console.error('Unhandled runtime error caught in window:', event.error || event.message);
    const root = document.getElementById('root');
    if (root && (!root.innerHTML || root.innerHTML.trim() === '')) {
        root.innerHTML = `
      <div style="min-height:100vh;background:#08080c;color:#f8fafc;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;font-family:system-ui,-apple-system,sans-serif;text-align:center;">
        <div style="max-width:520px;background:#121218;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:36px 28px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
          <div style="font-size:32px;margin-bottom:12px;">⚠️</div>
          <h2 style="font-size:22px;font-weight:700;margin-bottom:10px;color:#f8fafc;">QUANTARA System Recovery</h2>
          <p style="font-size:14px;color:#94a3b8;line-height:1.6;margin-bottom:20px;">
            ${event.message || 'A browser error occurred during startup.'}
          </p>
          <button onclick="localStorage.clear();window.location.reload();" style="background:#ccff00;color:#08080c;font-weight:700;font-size:14px;padding:12px 28px;border-radius:9999px;border:none;cursor:pointer;">
            Clear Local Storage &amp; Reload
          </button>
        </div>
      </div>
    `;
    }
});

const rootElement = document.getElementById('root');
if (rootElement) {
    createRoot(rootElement).render(
        <StrictMode>
            <App />
        </StrictMode>,
    );
}
