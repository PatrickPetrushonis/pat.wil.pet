import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/oxygen/400.css';
import '@fontsource/oxygen/700.css';
import './styles/main.scss';
import App from './App';

const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('Mount element #root not found in index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
