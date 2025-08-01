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
  forum: {
    topics: string;
    topicDetails: string;
    topicComments: string;
    updateTopic: string;
    deleteTopic: string;
    updateComment: string;
    deleteComment: string;
  };
  chats: {
    start: string;
    messages: string;
    list: string;
  };
  tutor: {
    // TUTOR PROFILE MANAGEMENT
    getProfile: string;
    createProfile: string;
    updateProfile: string;

    // TUTOR AVAILABILITY MANAGEMENT
    getAvailability: string;
    createAvailability: string;

    // TUTOR BOOKING MANAGEMENT
    getBookings: string;
  };
  learner: {
    // LEARNER TUTOR DISCOVERY
    browseTutors: string;

    // DETAILED TUTOR INFORMATION
    basicTutorProfile: string;
    comprehensiveTutorProfile: string;
    tutorExpertise: string;
    tutorEducation: string;
    tutorReviews: string;
    tutorAvailabilityCalendar: string;
    tutorGroupCourses: string;
  };
  subscriptions: {
    getSubscriptions: string;
  };
  questionnaire: {
    getTemplates: string;
    startTemplate: string;
    getSections: string;
    saveAnswers: string;
    submitAnswers: string;
  };
  landing: {
    getCourses: string;
    getCategories: string;
  };
  tutors: {
    getProfiles: string;
  };
  navigation: {
    sidenavigation: string;
    topnavigation: string;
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
    list: '/explore/courses',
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
    list: '/blog',
    detail: '/blog/:slug',
    create: '/blog',
    update: '/blog/:slug',
    delete: '/blog/:slug',
    categories: '/blog/categories',
    featured: '/blog/featured',
    popular: '/blog/popular',
    byAuthor: '/blog/author/:authorId',
    like: '/blog/:slug/like',
    unlike: '/blog/:slug/unlike',
    save: '/blog/:slug/save',
    unsave: '/blog/:slug/unsave',
    search: '/blog/search',
    tags: '/blog/tags',
  },
  forum: {
    topics: '/forum/topics',
    topicDetails: '/forum/topics/:slug',
    topicComments: '/forum/topics/:slug/comments',
    updateTopic: '/forum/topics/:topicId',
    deleteTopic: '/forum/topics/:topicId',
    updateComment: '/forum/comments/:commentId',
    deleteComment: '/forum/comments/:commentId',
  },
  chats: {
    start: '/chats/start',
    messages: '/chats/:chatId/messages',
    list: '/chats',
  },

  tutor: {
    // TUTOR PROFILE MANAGEMENT
    getProfile: '/booking/tutor/profile', // GET
    createProfile: '/booking/tutor/profile', // POST
    updateProfile: '/booking/tutor/profile', // PUT

    // TUTOR AVAILABILITY MANAGEMENT
    getAvailability: '/booking/tutor/availability', // GET (query params)
    createAvailability: '/booking/tutor/availability', // POST

    // TUTOR BOOKING MANAGEMENT
    getBookings: '/booking/tutor/bookings', // GET
  },

  learner: {
    // LEARNER TUTOR DISCOVERY
    browseTutors: '/booking/learner/tutors', // GET (query params)

    // DETAILED TUTOR INFORMATION
    basicTutorProfile: '/booking/learner/tutors/:tutor_id', // GET
    comprehensiveTutorProfile: '/booking/learner/tutors/:tutor_id/profile', // GET
    tutorExpertise: '/booking/learner/tutors/:tutor_id/expertise', // GET
    tutorEducation: '/booking/learner/tutors/:tutor_id/education', // GET
    tutorReviews: '/booking/learner/tutors/:tutor_id/reviews', // GET (query params)
    tutorAvailabilityCalendar: '/booking/learner/tutors/:tutor_id/availability', // GET (query params)
    tutorGroupCourses: '/booking/learner/tutors/:tutor_id/group-courses', // GET (query params)
  },

  subscriptions: {
    getSubscriptions: '/subscriptions', // GET
  },

  questionnaire: {
    getTemplates: '/user/questionnaires/templates', // GET
    startTemplate: '/user/questionnaires/:templateId/start', // GET
    getSections: '/user/questionnaires/:uqId/sections/:stepKey', // GET
    saveAnswers: '/user/questionnaires/:uqId/answers', // POST
    submitAnswers: '/user/questionnaires/:uqId/complete', // POST
  },

  landing: {
    getCourses: '/user/explore/courses', // GET
    getCategories: '/user/explore/categories', // GET
  },

  tutors: {
    getProfiles: '/user/explore/tutors/profiles', // GET
  },

  navigation:{
    sidenavigation:'/navigation?navType=side',
    topnavigation:'/navigation?navType=top'
  }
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
