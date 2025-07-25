import { environment } from '../environments/environment.dev';

export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
  mockMode: boolean;
  headers: Record<string, string>;
}

export interface ApiEndpoints {
  auth: {
    login: string;
    register: string;
    logout: string;
    refreshToken: string;
    forgotPassword: string;
    resetPassword: string;
    verifyEmail: string;
  };
  users: {
    profile: string;
    updateProfile: string;
    changePassword: string;
    uploadAvatar: string;
  };
  courses: {
    list: string;
    detail: string;
    enroll: string;
    unenroll: string;
    progress: string;
    search: string;
    categories: string;
  };
  instructor: {
    dashboard: string;
    courses: string;
    createCourse: string;
    updateCourse: string;
    students: string;
    analytics: string;
  };
  admin: {
    dashboard: string;
    users: string;
    courses: string;
    analytics: string;
    settings: string;
  };
  payments: {
    methods: string;
    process: string;
    history: string;
    refund: string;
  };
  blogs: {
    list: string;
    detail: string;
    create: string;
    update: string;
    delete: string;
    categories: string;
    featured: string;
    popular: string;
    byAuthor: string;
    like: string;
    unlike: string;
    save: string;
    unsave: string;
    search: string;
    tags: string;
  };
}

// Get current environment configuration
const getCurrentEnvironment = () => {
  const env = (window as any)?.APP_ENV || 'development';
  
  switch (env) {
    case 'production':
      return import('../environments/environment.prod').then(mod => mod.environment);
    case 'staging':
      return import('../environments/environment.staging').then(mod => mod.environment);
    case 'local':
      return import('../environments/environment.local').then(mod => mod.environment);
    default:
      return Promise.resolve(environment);
  }
};

// API Configuration
export const getApiConfig = async (): Promise<ApiConfig> => {
  const env = await getCurrentEnvironment();
  
  return {
    baseUrl: env.api.baseUrl,
    timeout: env.api.timeout,
    retryAttempts: env.api.retryAttempts,
    retryDelay: env.api.retryDelay,
    mockMode: env.api.mockMode,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...env.headers,
    },
  };
};

// API Endpoints
export const API_ENDPOINTS: ApiEndpoints = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refreshToken: '/auth/refresh-token',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    verifyEmail: '/auth/verify-email',
  },
  users: {
    profile: '/profile',
    updateProfile: '/users/profile',
    changePassword: '/users/change-password',
    uploadAvatar: '/users/avatar',
  },
  courses: {
    list: '/courses',
    detail: '/courses/:id',
    enroll: '/courses/:id/enroll',
    unenroll: '/courses/:id/unenroll',
    progress: '/courses/:id/progress',
    search: '/courses/search',
    categories: '/courses/categories',
  },
  instructor: {
    dashboard: '/instructor/dashboard',
    courses: '/instructor/courses',
    createCourse: '/instructor/courses',
    updateCourse: '/instructor/courses/:id',
    students: '/instructor/students',
    analytics: '/instructor/analytics',
  },
  admin: {
    dashboard: '/admin/dashboard',
    users: '/admin/users',
    courses: '/admin/courses',
    analytics: '/admin/analytics',
    settings: '/admin/settings',
  },
  payments: {
    methods: '/payments/methods',
    process: '/payments/process',
    history: '/payments/history',
    refund: '/payments/refund',
  },
  blogs: {
    list: '/blogs',
    detail: '/blogs/:id',
    create: '/blogs',
    update: '/blogs/:id',
    delete: '/blogs/:id',
    categories: '/blogs/categories',
    featured: '/blogs/featured',
    popular: '/blogs/popular',
    byAuthor: '/blogs/author/:authorId',
    like: '/blogs/:id/like',
    unlike: '/blogs/:id/unlike',
    save: '/blogs/:id/save',
    unsave: '/blogs/:id/unsave',
    search: '/blogs/search',
    tags: '/blogs/tags',
  },
};

// Utility function to replace path parameters
export const buildEndpoint = (endpoint: string, params: Record<string, string | number> = {}): string => {
  let url = endpoint;
  Object.entries(params).forEach(([key, value]) => {
    url = url.replace(`:${key}`, String(value));
  });
  return url;
};

// Feature-specific API modes
export const API_FEATURE_MODES = {
  auth: process.env.REACT_APP_AUTH_API_MODE || 'live',
  courses: process.env.REACT_APP_COURSES_API_MODE || 'mock',
  payments: process.env.REACT_APP_PAYMENTS_API_MODE || 'mock',
  notifications: process.env.REACT_APP_NOTIFICATIONS_API_MODE || 'mock',
  analytics: process.env.REACT_APP_ANALYTICS_API_MODE || 'mock',
  blogs: process.env.REACT_APP_BLOGS_API_MODE || 'mock',
} as const;

// Initialize API configuration
export const initializeApi = async (): Promise<void> => {
  try {
    const config = await getApiConfig();
    
    // Set up global API configuration
    (window as any).__API_CONFIG__ = config;
    
    // Log API initialization
    console.log('API Configuration initialized:', {
      baseUrl: config.baseUrl,
      mockMode: config.mockMode,
      timeout: config.timeout,
    });
    
    // Set up interceptors if needed
    if (config.headers['x-tenant-id']) {
      console.log('Tenant mode enabled:', config.headers['x-tenant-id']);
    }
    
  } catch (error) {
    console.error('Failed to initialize API configuration:', error);
  }
};
