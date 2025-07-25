export const environment = {
  production: true,
  environment: 'production',
  
  // API Configuration
  api: {
    baseUrl: 'http://44.211.182.40/api/v1',
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
    mockMode: false, // Live APIs only in production
  },

  // Firebase Configuration
  firebase: {
    projectId: 'dreamslms-prod',
    apiKey: 'your-prod-firebase-api-key',
    authDomain: 'dreamslms.firebaseapp.com',
    storageBucket: 'dreamslms.appspot.com',
    messagingSenderId: 'your-prod-sender-id',
    appId: 'your-prod-app-id',
  },

  // CDN Configuration
  cdn: {
    baseUrl: 'https://cdn.dreamslms.com',
    imageOptimization: true,
    enableWebP: true,
  },

  // Feature Flags
  features: {
    enableAnalytics: true,
    enablePushNotifications: true,
    enableOfflineMode: true,
    enableAdvancedSearch: true,
    enableVideoStreaming: true,
  },

  // Performance Monitoring
  monitoring: {
    enableSentry: true,
    enablePerformanceTracking: true,
    sampleRate: 0.1,
  },

  // Headers Configuration
  headers: {
    'x-tenant-id': 'prod-tenant',
    'x-app-version': '1.0.0',
    'x-environment': 'production',
  },

  // Logging
  logging: {
    level: 'error',
    enableConsoleLog: false,
    enableRemoteLogging: true,
  },
};
