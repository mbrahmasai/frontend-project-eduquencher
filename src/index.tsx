import React from 'react';
import ReactDOM from 'react-dom/client';
import "../src/style/css/iconsax.css";
import ALLRoutes from './feature-module/router/router';
import { BrowserRouter } from 'react-router-dom';
import { base_path } from './environment';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import './index.scss';
import { Provider } from 'react-redux';
import store from './core/redux/store';
import "../node_modules/@tabler/icons-webfont/dist/tabler-icons.css";
import "../node_modules/@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";

// Import environment and API configurations
import { initializeApi } from './config/api/api.config';
import { AuthProvider } from './context/AuthContext';

// MSW Setup
async function enableMocking() {
  // Check if we should enable mocking (only in development)
  const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  
  if (!isDevelopment) {
    return;
  }

  const { worker } = await import('./services/msw/browser');
  
  // Start the worker
  return worker.start({
    onUnhandledRequest: 'warn',
    serviceWorker: {
      url: '/mockServiceWorker.js'
    }
  });
}

// Initialize the application
async function initializeApp() {
  // Enable MSW if in development mode
  await enableMocking();
  
  // Initialize API configuration
  initializeApi();
  
  // Render the app
  const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
  );
  
  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <AuthProvider>
          <BrowserRouter basename={base_path}>
            <ALLRoutes />
          </BrowserRouter>
        </AuthProvider>
      </Provider>
    </React.StrictMode>
  );
}

// Start the application
initializeApp().catch(console.error);
