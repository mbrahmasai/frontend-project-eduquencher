export const environment = {
  production: false,
  environment: 'development',
  
  // API Configuration
  api: {
    baseUrl: 'http://44.211.182.40/user',
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000,
    mockMode: true, // Enable mock APIs for development
  },

  // Firebase Configuration
  firebase: {
    projectId: 'dreamslms-dev',
    apiKey: 'your-dev-firebase-api-key',
    authDomain: 'dreamslms-dev.firebaseapp.com',
    storageBucket: 'dreamslms-dev.appspot.com',
    messagingSenderId: 'your-dev-sender-id',
    appId: 'your-dev-app-id',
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
    enablePerformanceTracking: false,
    sampleRate: 0.1,
  },

  // Headers Configuration
  headers: {
    'x-tenant-id': '00000000-0000-0000-0000-000000000001',
    'x-app-version': '1.0.0-dev',
    'x-environment': 'development',
  },

  // Logging
  logging: {
    level: 'debug',
    enableConsoleLog: true,
    enableRemoteLogging: false,
  },
};
