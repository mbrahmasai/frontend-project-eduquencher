export const environment = {
  production: false,
  environment: 'local',
  
  // API Configuration
  api: {
    baseUrl: 'http://localhost:3001/api/v1',
    timeout: 30000,
    retryAttempts: 1,
    retryDelay: 500,
    mockMode: true, // Enable mock APIs for local development
  },

  // Firebase Configuration
  firebase: {
    projectId: 'dreamslms-local',
    apiKey: 'your-local-firebase-api-key',
    authDomain: 'localhost',
    storageBucket: 'dreamslms-local.appspot.com',
    messagingSenderId: 'your-local-sender-id',
    appId: 'your-local-app-id',
  },

  // CDN Configuration
  cdn: {
    baseUrl: 'http://localhost:3000/assets',
    imageOptimization: false,
    enableWebP: false,
  },

  // Feature Flags
  features: {
    enableAnalytics: false,
    enablePushNotifications: false,
    enableOfflineMode: true,
    enableAdvancedSearch: true,
    enableVideoStreaming: true,
  },

  // Performance Monitoring
  monitoring: {
    enableSentry: false,
    enablePerformanceTracking: true,
    sampleRate: 1.0,
  },

  // Headers Configuration
  headers: {
    'x-tenant-id': 'local-tenant',
    'x-app-version': '1.0.0-local',
    'x-environment': 'local',
  },

  // Logging
  logging: {
    level: 'debug',
    enableConsoleLog: true,
    enableRemoteLogging: false,
  },
};
