export interface MaintenanceConfig {
  isEnabled: boolean;
  type: 'scheduled' | 'emergency' | 'api_error';
  title?: string;
  message?: string;
  estimatedTime?: string;
  showFeatures: boolean;
  showContact: boolean;
  contactEmail?: string;
  socialLinks?: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
  redirectAfterMaintenance?: string;
}

export interface AppMaintenanceStatus {
  isDowntime: boolean;
  scheduled: MaintenanceConfig;
  emergency: MaintenanceConfig;
  apiError: MaintenanceConfig;
}

// Get maintenance configuration from environment variables
export const getMaintenanceConfig = (): AppMaintenanceStatus => {
  // Global downtime flag
  const isDowntime = process.env.REACT_APP_IS_DOWNTIME === 'true';
  
  // Scheduled maintenance config
  const scheduledEnabled = process.env.REACT_APP_SCHEDULED_MAINTENANCE === 'true';
  const scheduledMessage = process.env.REACT_APP_SCHEDULED_MESSAGE;
  const scheduledTime = process.env.REACT_APP_SCHEDULED_ESTIMATED_TIME;
  
  // Emergency maintenance config
  const emergencyEnabled = process.env.REACT_APP_EMERGENCY_MAINTENANCE === 'true';
  const emergencyMessage = process.env.REACT_APP_EMERGENCY_MESSAGE;
  const emergencyTime = process.env.REACT_APP_EMERGENCY_ESTIMATED_TIME;
  
  // API error config - check both environment variable and global state
  const apiErrorEnabled = process.env.REACT_APP_API_ERROR_MAINTENANCE === 'true';
  const apiErrorMessage = process.env.REACT_APP_API_ERROR_MESSAGE;
  const severityOnly = process.env.REACT_APP_API_ERROR_MAINTENANCE_SEVERE_ONLY !== 'false'; // Default to true
  
  // Check if API error maintenance was triggered globally
  const isApiErrorTriggered = (window as any).__API_ERROR_MAINTENANCE_TRIGGERED__ || false;
  
  // Contact information
  const contactEmail = process.env.REACT_APP_SUPPORT_EMAIL || 'support@eduquencher.com';
  const twitterHandle = process.env.REACT_APP_TWITTER_HANDLE || '@eduquencher';
  const facebookUrl = process.env.REACT_APP_FACEBOOK_URL;
  const instagramUrl = process.env.REACT_APP_INSTAGRAM_URL;
  
  // Other settings
  const showFeatures = process.env.REACT_APP_MAINTENANCE_SHOW_FEATURES !== 'false';
  const showContact = process.env.REACT_APP_MAINTENANCE_SHOW_CONTACT !== 'false';
  const redirectUrl = process.env.REACT_APP_MAINTENANCE_REDIRECT_URL;
  
  return {
    isDowntime,
    scheduled: {
      isEnabled: scheduledEnabled,
      type: 'scheduled',
      title: 'Scheduled Maintenance',
      message: scheduledMessage || 'We\'re currently performing scheduled maintenance to improve your experience.',
      estimatedTime: scheduledTime,
      showFeatures,
      showContact,
      contactEmail,
      socialLinks: {
        twitter: twitterHandle,
        facebook: facebookUrl,
        instagram: instagramUrl,
      },
      redirectAfterMaintenance: redirectUrl,
    },
    emergency: {
      isEnabled: emergencyEnabled,
      type: 'emergency',
      title: 'Emergency Maintenance',
      message: emergencyMessage || 'We\'re experiencing technical difficulties and are working hard to resolve them as quickly as possible.',
      estimatedTime: emergencyTime,
      showFeatures: false, // Usually don't show features during emergency
      showContact,
      contactEmail,
      socialLinks: {
        twitter: twitterHandle,
        facebook: facebookUrl,
        instagram: instagramUrl,
      },
      redirectAfterMaintenance: redirectUrl,
    },
    apiError: {
      isEnabled: apiErrorEnabled && isApiErrorTriggered,
      type: 'api_error',
      title: 'Service Temporarily Unavailable',
      message: apiErrorMessage || 'We\'re aware of the issue and our team is working to restore service. Please try again in a few minutes.',
      estimatedTime: undefined,
      showFeatures: false,
      showContact,
      contactEmail,
      socialLinks: {
        twitter: twitterHandle,
        facebook: facebookUrl,
        instagram: instagramUrl,
      },
      redirectAfterMaintenance: redirectUrl,
    },
  };
};

// Utility function to check if any maintenance mode is active
export const isMaintenanceModeActive = (): boolean => {
  const config = getMaintenanceConfig();
  return config.isDowntime || config.scheduled.isEnabled || config.emergency.isEnabled || config.apiError.isEnabled;
};

// Get the appropriate maintenance config based on priority
// Priority: Emergency > API Error > Scheduled
export const getActiveMaintenanceConfig = (): MaintenanceConfig | null => {
  const config = getMaintenanceConfig();
  
  // Check emergency first (highest priority)
  if (config.emergency.isEnabled) {
    return config.emergency;
  }
  
  // Check API error second
  if (config.apiError.isEnabled) {
    return config.apiError;
  }
  
  // Check scheduled maintenance
  if (config.scheduled.isEnabled || config.isDowntime) {
    return config.scheduled;
  }
  
  return null;
};

// Log maintenance status for debugging
export const logMaintenanceStatus = (): void => {
  const config = getMaintenanceConfig();
  const activeConfig = getActiveMaintenanceConfig();
  
  console.log('🔧 Maintenance Status:', {
    isDowntime: config.isDowntime,
    scheduledEnabled: config.scheduled.isEnabled,
    emergencyEnabled: config.emergency.isEnabled,
    apiErrorEnabled: config.apiError.isEnabled,
    activeMaintenanceType: activeConfig?.type || 'none',
  });
  
  if (activeConfig) {
    console.log('🚨 Maintenance Mode Active:', {
      type: activeConfig.type,
      title: activeConfig.title,
      hasEstimatedTime: !!activeConfig.estimatedTime,
    });
  }
};
