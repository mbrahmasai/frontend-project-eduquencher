export const environment = {
  production: false,
  environment: 'staging',
  
  // API Configuration
  api: {
    baseUrl: 'http://44.211.182.40/api/v1',
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
    mockMode: false, // Use live APIs in staging
  },

  // Firebase Configuration
  firebase: {
    projectId: 'dreamslms-staging',
    apiKey: 'your-staging-firebase-api-key',
    authDomain: 'dreamslms-staging.firebaseapp.com',
    storageBucket: 'dreamslms-staging.appspot.com',
    messagingSenderId: 'your-staging-sender-id',
    appId: 'your-staging-app-id',
  },

  // CDN Configuration
  cdn: {
    baseUrl: 'https://cdn-staging.dreamslms.com',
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
    sampleRate: 0.5,
  },

  // Headers Configuration
  headers: {
    'x-tenant-id': 'staging-tenant',
    'x-app-version': '1.0.0-staging',
    'x-environment': 'staging',
  },

  // Logging
  logging: {
    level: 'info',
    enableConsoleLog: false,
    enableRemoteLogging: true,
  },
};
