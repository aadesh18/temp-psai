import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Simple recovery fallback component
const SimpleRecovery = () => (
  <div style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #E62727, #000, #E62727)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '2rem'
  }}>
    <div style={{
      textAlign: 'center',
      padding: '2rem',
      background: 'rgba(0,0,0,0.3)',
      borderRadius: '12px',
      backdropFilter: 'blur(10px)',
      maxWidth: '500px',
      width: '100%'
    }}>
      <h1 style={{ margin: '0 0 1rem 0', fontSize: '1.5rem' }}>PropertyShield AI</h1>
      <p style={{ margin: '0 0 1.5rem 0', opacity: 0.9 }}>Application temporarily unavailable</p>
      <button 
        onClick={() => {
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = '/dashboard';
        }}
        style={{
          padding: '0.75rem 1.5rem',
          background: '#E62727',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '500'
        }}
      >
        Go to Dashboard
      </button>
    </div>
  </div>
);

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

const root = createRoot(rootElement);

// Enhanced root rendering with recovery fallback
try {
  root.render(<App />);
} catch (renderError) {
  console.error('Critical render error:', renderError);
  
  // If main app fails, try simple recovery
  try {
    root.render(<SimpleRecovery />);
  } catch (recoveryError) {
    console.error('Recovery component also failed:', recoveryError);
    
    // Final fallback: direct DOM manipulation
    rootElement.innerHTML = `
      <div style="
        display: flex; 
        align-items: center; 
        justify-content: center; 
        min-height: 100vh; 
        background: linear-gradient(135deg, #E62727, #000, #E62727); 
        color: white; 
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        padding: 2rem;
      ">
        <div style="
          text-align: center; 
          padding: 2rem; 
          background: rgba(0,0,0,0.3); 
          border-radius: 12px; 
          backdrop-filter: blur(10px);
          max-width: 500px;
          width: 100%;
        ">
          <h1 style="margin: 0 0 1rem 0; font-size: 1.5rem;">PropertyShield AI</h1>
          <p style="margin: 0 0 1.5rem 0; opacity: 0.9;">Application temporarily unavailable</p>
          <button 
            onclick="window.location.href='/dashboard'" 
            style="
              padding: 0.75rem 1.5rem; 
              background: #E62727; 
              color: white; 
              border: none; 
              border-radius: 6px; 
              cursor: pointer; 
              font-weight: 500;
              margin-right: 0.5rem;
            "
          >
            Go to Dashboard
          </button>
          <button 
            onclick="window.location.reload()" 
            style="
              padding: 0.75rem 1.5rem; 
              background: transparent; 
              color: white; 
              border: 1px solid rgba(255,255,255,0.3); 
              border-radius: 6px; 
              cursor: pointer; 
              font-weight: 500;
            "
          >
            Refresh
          </button>
        </div>
      </div>
    `;
  }
}
