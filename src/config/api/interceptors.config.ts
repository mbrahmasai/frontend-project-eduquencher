export const INTERCEPTOR_CONFIG = {
  // Request interceptor configuration
  request: {
    enableLogging: true,
    enableTiming: true,
    enableAuth: true,
    enableTenantHeaders: true,
    enableRetry: true,
    retryConditions: ['network', 'timeout', '5xx'],
  },

  // Response interceptor configuration
  response: {
    enableLogging: true,
    enableErrorHandling: true,
    enableDataTransformation: true,
    enableCaching: false,
  },

  // Authentication interceptor
  auth: {
    tokenHeader: 'Authorization',
    tokenPrefix: 'Bearer',
    refreshTokenEndpoint: '/auth/refresh-token',
    loginRedirectPath: '/login',
    excludePaths: ['/auth/login', '/auth/register', '/auth/forgot-password'],
  },

  // Tenant interceptor
  tenant: {
    headerName: 'x-tenant-id',
    defaultTenant: 'default',
    enableDynamicTenant: true,
  },

  // Error handling
  errorHandling: {
    showNotifications: true,
    logErrors: true,
    retryAttempts: 3,
    retryDelay: 1000,
    enableFallback: true,
  },

  // Caching configuration
  caching: {
    enableResponseCache: false,
    cacheDuration: 300000, // 5 minutes
    cacheExclusions: ['/auth/', '/payments/'],
  },

  // Rate limiting
  rateLimiting: {
    enableClientSideRateLimit: true,
    requestsPerMinute: 60,
    enableRequestQueue: true,
  },
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
} as const;

// Request timeout configurations
export const TIMEOUT_CONFIG = {
  short: 5000,    // 5 seconds
  medium: 15000,  // 15 seconds
  long: 30000,    // 30 seconds
  upload: 60000,  // 1 minute
  download: 120000, // 2 minutes
} as const;
