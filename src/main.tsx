
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AuthProvider } from './context/AuthContext';
import { initializeTheme } from './utils/theme';

import App from './App';
import './styles/index.css';

initializeTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);
