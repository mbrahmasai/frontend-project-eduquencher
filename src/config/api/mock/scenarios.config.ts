export const MOCK_SCENARIOS = {
  // Authentication scenarios
  auth: {
    loginSuccess: {
      name: 'Login Success',
      description: 'Successful login with valid credentials',
      delay: 1000,
      response: 'success',
    },
    loginFailure: {
      name: 'Login Failure',
      description: 'Failed login with invalid credentials',
      delay: 1500,
      response: 'unauthorized',
    },
    sessionExpired: {
      name: 'Session Expired',
      description: 'User session has expired',
      delay: 500,
      response: 'unauthorized',
    },
    networkError: {
      name: 'Network Error',
      description: 'Network connectivity issues',
      delay: 5000,
      response: 'networkError',
    },
  },

  // Course scenarios
  courses: {
    loadCourses: {
      name: 'Load Courses',
      description: 'Load course list successfully',
      delay: 800,
      response: 'success',
    },
    searchCourses: {
      name: 'Search Courses',
      description: 'Search courses with filters',
      delay: 600,
      response: 'success',
    },
    enrollmentSuccess: {
      name: 'Enrollment Success',
      description: 'Successfully enroll in a course',
      delay: 1200,
      response: 'success',
    },
    enrollmentFailure: {
      name: 'Enrollment Failure',
      description: 'Failed to enroll due to payment issues',
      delay: 1500,
      response: 'error',
    },
  },

  // Payment scenarios
  payments: {
    paymentSuccess: {
      name: 'Payment Success',
      description: 'Successful payment processing',
      delay: 3000,
      response: 'success',
    },
    paymentFailure: {
      name: 'Payment Failure',
      description: 'Payment declined by bank',
      delay: 2500,
      response: 'error',
    },
    paymentPending: {
      name: 'Payment Pending',
      description: 'Payment is being processed',
      delay: 4000,
      response: 'pending',
    },
  },

  // Error scenarios
  errors: {
    serverError: {
      name: 'Server Error',
      description: 'Internal server error',
      delay: 1000,
      response: 'serverError',
    },
    validationError: {
      name: 'Validation Error',
      description: 'Form validation errors',
      delay: 500,
      response: 'validation',
    },
    rateLimitError: {
      name: 'Rate Limit Error',
      description: 'Too many requests',
      delay: 300,
      response: 'rateLimited',
    },
  },

  // Performance scenarios
  performance: {
    slow: {
      name: 'Slow Response',
      description: 'Simulates slow network conditions',
      delay: 5000,
      response: 'success',
    },
    fast: {
      name: 'Fast Response',
      description: 'Simulates fast network conditions',
      delay: 100,
      response: 'success',
    },
    timeout: {
      name: 'Request Timeout',
      description: 'Simulates request timeout',
      delay: 30000,
      response: 'timeout',
    },
  },
} as const;

// Scenario configurations for different environments
export const ENVIRONMENT_SCENARIOS = {
  development: {
    enableAllScenarios: true,
    defaultScenario: 'auth.loginSuccess',
    errorRate: 0.1,
    networkDelay: 500,
  },
  testing: {
    enableAllScenarios: true,
    defaultScenario: 'auth.loginSuccess',
    errorRate: 0.2,
    networkDelay: 100,
  },
  staging: {
    enableAllScenarios: false,
    defaultScenario: 'auth.loginSuccess',
    errorRate: 0.05,
    networkDelay: 200,
  },
} as const;
