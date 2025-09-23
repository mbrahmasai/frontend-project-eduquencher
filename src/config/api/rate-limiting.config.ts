export const RATE_LIMITING_CONFIG = {
  // Global rate limiting
  global: {
    requestsPerMinute: 60,
    requestsPerHour: 1000,
    enableBurst: true,
    burstLimit: 10,
  },

  // Endpoint-specific rate limiting
  endpoints: {
    '/auth/login': {
      requestsPerMinute: 5,
      requestsPerHour: 20,
      blockDuration: 900000, // 15 minutes
    },
    '/auth/register': {
      requestsPerMinute: 3,
      requestsPerHour: 10,
      blockDuration: 1800000, // 30 minutes
    },
    '/auth/forgot-password': {
      requestsPerMinute: 2,
      requestsPerHour: 5,
      blockDuration: 3600000, // 1 hour
    },
    '/uploads/*': {
      requestsPerMinute: 10,
      requestsPerHour: 100,
      maxFileSize: 10485760, // 10MB
    },
    '/search/*': {
      requestsPerMinute: 30,
      requestsPerHour: 500,
      enableDebounce: true,
      debounceTime: 300,
    },
  },

  // User-based rate limiting
  userLimits: {
    guest: {
      requestsPerMinute: 20,
      requestsPerHour: 200,
    },
    student: {
      requestsPerMinute: 40,
      requestsPerHour: 800,
    },
    instructor: {
      requestsPerMinute: 60,
      requestsPerHour: 1200,
    },
    admin: {
      requestsPerMinute: 100,
      requestsPerHour: 2000,
    },
  },

  // Rate limiting strategies
  strategies: {
    sliding_window: {
      enabled: true,
      windowSize: 60000, // 1 minute
    },
    token_bucket: {
      enabled: false,
      capacity: 10,
      refillRate: 1,
    },
    leaky_bucket: {
      enabled: false,
      capacity: 10,
      leakRate: 1,
    },
  },

  // Error responses
  errorResponses: {
    tooManyRequests: {
      status: 429,
      message: 'Too many requests. Please try again later.',
      retryAfter: 60,
    },
    blocked: {
      status: 429,
      message: 'Request blocked due to rate limit violation.',
      retryAfter: 900,
    },
  },
} as const;
