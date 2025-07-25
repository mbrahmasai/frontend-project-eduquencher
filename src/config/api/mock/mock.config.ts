export const MOCK_CONFIG = {
  // Mock API server configuration
  server: {
    enableMockWorker: true,
    enableNetworkFallback: false,
    baseUrl: 'http://localhost:3001/api/v1',
    port: 3001,
  },

  // Response simulation
  responses: {
    enableDelays: true,
    minDelay: 100,
    maxDelay: 2000,
    enableRandomErrors: false,
    errorRate: 0.05, // 5% error rate
    enableRealistic: true,
  },

  // Feature-specific mock configurations
  features: {
    auth: {
      enabled: true,
      useRealTokens: false,
      sessionDuration: 3600000, // 1 hour
      autoLogin: false,
    },
    courses: {
      enabled: true,
      generateDynamicData: true,
      courseCount: 50,
      enableProgress: true,
    },
    payments: {
      enabled: true,
      simulateProcessing: true,
      processingDelay: 3000,
      successRate: 0.95,
    },
    notifications: {
      enabled: true,
      realtimeUpdates: false,
      notificationCount: 20,
    },
    uploads: {
      enabled: true,
      simulateUpload: true,
      uploadDelay: 2000,
      maxFileSize: 10485760, // 10MB
    },
  },

  // Mock data configuration
  data: {
    enablePersistence: false,
    resetOnReload: true,
    seedData: true,
    enableRelations: true,
  },

  // Error scenarios
  errorScenarios: {
    networkError: {
      enabled: false,
      probability: 0.02,
    },
    serverError: {
      enabled: false,
      probability: 0.01,
    },
    timeout: {
      enabled: false,
      probability: 0.01,
    },
    validation: {
      enabled: false,
      probability: 0.05,
    },
  },

  // Development tools
  devTools: {
    enableLogger: true,
    enableInspector: true,
    enableRecorder: false,
    logLevel: 'info',
  },
} as const;

// Mock response templates
export const MOCK_RESPONSE_TEMPLATES = {
  success: {
    status: 200,
    data: null,
    message: 'Success',
    timestamp: new Date().toISOString(),
  },
  created: {
    status: 201,
    data: null,
    message: 'Created successfully',
    timestamp: new Date().toISOString(),
  },
  error: {
    status: 400,
    error: {
      code: 'BAD_REQUEST',
      message: 'Invalid request',
      details: null,
    },
    timestamp: new Date().toISOString(),
  },
  unauthorized: {
    status: 401,
    error: {
      code: 'UNAUTHORIZED',
      message: 'Authentication required',
      details: null,
    },
    timestamp: new Date().toISOString(),
  },
  forbidden: {
    status: 403,
    error: {
      code: 'FORBIDDEN',
      message: 'Access denied',
      details: null,
    },
    timestamp: new Date().toISOString(),
  },
  notFound: {
    status: 404,
    error: {
      code: 'NOT_FOUND',
      message: 'Resource not found',
      details: null,
    },
    timestamp: new Date().toISOString(),
  },
  validation: {
    status: 422,
    error: {
      code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      details: [],
    },
    timestamp: new Date().toISOString(),
  },
  serverError: {
    status: 500,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Internal server error',
      details: null,
    },
    timestamp: new Date().toISOString(),
  },
} as const;
