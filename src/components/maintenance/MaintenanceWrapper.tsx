import React from 'react';
import MaintenancePage from './MaintenancePage';
import { 
  getActiveMaintenanceConfig, 
  isMaintenanceModeActive, 
  logMaintenanceStatus 
} from '../../config/maintenance/maintenance.config';

interface MaintenanceWrapperProps {
  children: React.ReactNode;
  fallbackComponent?: React.ComponentType;
}

const MaintenanceWrapper: React.FC<MaintenanceWrapperProps> = ({ 
  children, 
  fallbackComponent: FallbackComponent 
}) => {
  // Log maintenance status for debugging
  React.useEffect(() => {
    logMaintenanceStatus();
  }, []);

  // Check if maintenance mode is active
  const isMaintenanceActive = isMaintenanceModeActive();
  
  if (isMaintenanceActive) {
    const activeConfig = getActiveMaintenanceConfig();
    
    if (activeConfig) {
      // Use custom fallback component if provided, otherwise use default MaintenancePage
      if (FallbackComponent) {
        return <FallbackComponent />;
      }
      
      return <MaintenancePage config={activeConfig} />;
    }
  }

  // Render children if no maintenance mode is active
  return <>{children}</>;
};

export default MaintenanceWrapper;
