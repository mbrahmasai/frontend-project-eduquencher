export const API_ENDPOINTS = {
  // Authentication Endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    CHANGE_PASSWORD: '/auth/change-password',
  },

  // User Management Endpoints
  USERS: {
    PROFILE: '/profile',
    UPDATE_PROFILE: '/users/profile',
    UPLOAD_AVATAR: '/users/avatar',
    GET_PREFERENCES: '/users/preferences',
    UPDATE_PREFERENCES: '/users/preferences',
    DELETE_ACCOUNT: '/users/delete',
  },

  // Course Management Endpoints
  COURSES: {
    LIST: '/courses',
    DETAIL: '/courses/:id',
    CREATE: '/courses',
    UPDATE: '/courses/:id',
    DELETE: '/courses/:id',
    ENROLL: '/courses/:id/enroll',
    UNENROLL: '/courses/:id/unenroll',
    PROGRESS: '/courses/:id/progress',
    SEARCH: '/courses/search',
    CATEGORIES: '/courses/categories',
    REVIEWS: '/courses/:id/reviews',
    LESSONS: '/courses/:id/lessons',
    LESSON_DETAIL: '/courses/:courseId/lessons/:lessonId',
    MARK_COMPLETE: '/courses/:courseId/lessons/:lessonId/complete',
  },

  // Instructor Endpoints
  INSTRUCTOR: {
    DASHBOARD: '/instructor/dashboard',
    COURSES: '/instructor/courses',
    CREATE_COURSE: '/instructor/courses',
    UPDATE_COURSE: '/instructor/courses/:id',
    DELETE_COURSE: '/instructor/courses/:id',
    STUDENTS: '/instructor/students',
    ANALYTICS: '/instructor/analytics',
    EARNINGS: '/instructor/earnings',
    REVIEWS: '/instructor/reviews',
  },

  // Student Endpoints
  STUDENT: {
    DASHBOARD: '/student/dashboard',
    ENROLLED_COURSES: '/student/courses',
    PROGRESS: '/student/progress',
    ASSIGNMENTS: '/student/assignments',
    GRADES: '/student/grades',
    CERTIFICATES: '/student/certificates',
    WISHLIST: '/student/wishlist',
  },

  // Admin Endpoints
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    USER_DETAIL: '/admin/users/:id',
    COURSES: '/admin/courses',
    COURSE_DETAIL: '/admin/courses/:id',
    ANALYTICS: '/admin/analytics',
    SETTINGS: '/admin/settings',
    REPORTS: '/admin/reports',
    PAYMENTS: '/admin/payments',
  },

  // Payment Endpoints
  PAYMENTS: {
    METHODS: '/payments/methods',
    PROCESS: '/payments/process',
    HISTORY: '/payments/history',
    REFUND: '/payments/refund',
    INVOICES: '/payments/invoices',
    SUBSCRIPTION: '/payments/subscription',
  },

  // Notification Endpoints
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: '/notifications/:id/read',
    MARK_ALL_READ: '/notifications/read-all',
    PREFERENCES: '/notifications/preferences',
  },

  // File Upload Endpoints
  UPLOADS: {
    IMAGE: '/uploads/image',
    VIDEO: '/uploads/video',
    DOCUMENT: '/uploads/document',
    AVATAR: '/uploads/avatar',
  },

  // Search and Filter Endpoints
  SEARCH: {
    GLOBAL: '/search',
    COURSES: '/search/courses',
    INSTRUCTORS: '/search/instructors',
    USERS: '/search/users',
  },
} as const;

// API Status Endpoints
export const STATUS_ENDPOINTS = {
  HEALTH: '/health',
  VERSION: '/version',
  METRICS: '/metrics',
} as const;

// Endpoint utility functions
export const buildEndpoint = (endpoint: string, params: Record<string, string | number> = {}): string => {
  let url = endpoint;
  Object.entries(params).forEach(([key, value]) => {
    url = url.replace(`:${key}`, String(value));
  });
  return url;
};

export const getFullUrl = (baseUrl: string, endpoint: string): string => {
  const cleanBaseUrl = baseUrl.replace(/\/$/, '');
  const cleanEndpoint = endpoint.replace(/^\//, '');
  return `${cleanBaseUrl}/${cleanEndpoint}`;
};
