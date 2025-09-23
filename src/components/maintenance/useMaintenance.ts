import { useState, useEffect } from 'react';
import { 
  getMaintenanceConfig, 
  getActiveMaintenanceConfig, 
  isMaintenanceModeActive,
  MaintenanceConfig 
} from '../../config/maintenance/maintenance.config';

export interface UseMaintenanceReturn {
  isMaintenanceModeActive: boolean;
  activeMaintenanceConfig: MaintenanceConfig | null;
  maintenanceType: 'scheduled' | 'emergency' | 'api_error' | null;
  shouldShowMaintenance: boolean;
  triggerApiErrorMaintenance: () => void;
  clearApiErrorMaintenance: () => void;
}

export const useMaintenance = (): UseMaintenanceReturn => {
  const [apiErrorTriggered, setApiErrorTriggered] = useState<boolean>(false);
  
  // Get config values
  const config = getMaintenanceConfig();
  const activeConfig = getActiveMaintenanceConfig();
  
  // Determine if maintenance should be shown
  const shouldShowMaintenance = isMaintenanceModeActive() || 
    (apiErrorTriggered && config.apiError.isEnabled);
  
  // Get the maintenance type
  const maintenanceType = activeConfig?.type || 
    (apiErrorTriggered && config.apiError.isEnabled ? 'api_error' : null);
  
  // Function to trigger API error maintenance
  const triggerApiErrorMaintenance = () => {
    if (config.apiError.isEnabled) {
      setApiErrorTriggered(true);
      console.log('🚨 API Error Maintenance triggered');
    }
  };
  
  // Function to clear API error maintenance
  const clearApiErrorMaintenance = () => {
    setApiErrorTriggered(false);
    console.log('✅ API Error Maintenance cleared');
  };
  
  // Auto-clear API error maintenance after a timeout (optional)
  useEffect(() => {
    if (apiErrorTriggered) {
      const timeout = setTimeout(() => {
        setApiErrorTriggered(false);
        console.log('⏰ API Error Maintenance auto-cleared after timeout');
      }, 5 * 60 * 1000); // 5 minutes
      
      return () => clearTimeout(timeout);
    }
  }, [apiErrorTriggered]);
  
  return {
    isMaintenanceModeActive: shouldShowMaintenance,
    activeMaintenanceConfig: shouldShowMaintenance ? 
      (activeConfig || (apiErrorTriggered ? config.apiError : null)) : null,
    maintenanceType,
    shouldShowMaintenance,
    triggerApiErrorMaintenance,
    clearApiErrorMaintenance,
  };
};

// Hook for API error handling
export const useApiErrorMaintenance = () => {
  const { triggerApiErrorMaintenance, clearApiErrorMaintenance } = useMaintenance();
  
  // Function to handle API errors
  const handleApiError = (error: any, options?: { 
    statusCodes?: number[]; 
    skipMaintenance?: boolean; 
  }) => {
    if (options?.skipMaintenance) return;
    
    const statusCodes = options?.statusCodes || [500, 502, 503, 504];
    
    // Check if error status should trigger maintenance
    if (error?.response?.status && statusCodes.includes(error.response.status)) {
      triggerApiErrorMaintenance();
      return true; // Maintenance was triggered
    }
    
    // Check for network errors
    if (error?.code === 'NETWORK_ERROR' || error?.message?.includes('Network Error')) {
      triggerApiErrorMaintenance();
      return true; // Maintenance was triggered
    }
    
    return false; // Maintenance was not triggered
  };
  
  return {
    handleApiError,
    triggerApiErrorMaintenance,
    clearApiErrorMaintenance,
  };
};
