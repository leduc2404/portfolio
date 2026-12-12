import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/case.css';
import './styles/cv.css';
import './styles/hub.css';

const normalizePath = (value = '') => value.replace(/\/+$/, '') || '/';

const matchesPrerenderedRoute = () => {
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (!canonical) return false;
  try {
    const ssrPath = normalizePath(new URL(canonical, window.location.origin).pathname);
    const currentPath = normalizePath(window.location.pathname);
    return ssrPath === currentPath;
  } catch {
    return false;
  }
};

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

if (container.hasChildNodes() && matchesPrerenderedRoute()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
