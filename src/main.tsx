import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  applyAccessibilityPreferences,
  loadAccessibilityPreferences,
} from './lib/accessibility';
import './styles/global.css';

applyAccessibilityPreferences(loadAccessibilityPreferences());

const container = document.getElementById('root');
if (!container) {
  throw new Error('Elemento #root não encontrado.');
}

createRoot(container).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
