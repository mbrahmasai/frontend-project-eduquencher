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
import { MaintenanceWrapper } from './components/maintenance';

// Initialize the application
async function initializeApp() {
  
  // Initialize API configuration
  initializeApi();
  
  // Render the app
  const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
  );
  
  root.render(
    <React.StrictMode>
      <MaintenanceWrapper>
        <Provider store={store}>
          <AuthProvider>
            <BrowserRouter basename={base_path}>
              <ALLRoutes />
            </BrowserRouter>
          </AuthProvider>
        </Provider>
      </MaintenanceWrapper>
    </React.StrictMode>
  );
}

// Start the application
initializeApp().catch(console.error);
