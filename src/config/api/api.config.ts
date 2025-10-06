export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
  mockMode: boolean;
  headers: Record<string, string>;
  apiKey?: string;
  isProduction: boolean;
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
    wsHealth: string;
    chatHealth: string;
    createOrFindChat: string;
    listUserChats: string;
    getChatMessages: (chat_id: string) => string;
    sendMessage: (chat_id: string) => string;
    getOnlineUsersInChat: (chat_id: string) => string;
    getUserOnlineStatus: (user_id: string) => string;
    setUserStatus: (user_id: string) => string;
    getAllOnlineUsers: string;
    getWebsocketStats: string;
  };
  tutor: {
    // TUTOR PROFILE MANAGEMENT
    getProfile: string;
    getAllMyTutorProfiles: string;
    createProfile: string;
    updateProfile: string;
    deletemyprofile: string; // DELETE

    // TUTOR AVAILABILITY MANAGEMENT
    getAvailability: string;
    createAvailability: string;

    // TUTOR BOOKING MANAGEMENT
    getBookings: string;

    details: string;
    filterOptions: string;
    getProfileById: string;
    getReviewsById: string;
    getSessions: string;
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

    learnerBooking: string;
  };
  subscriptions: {
    getSubscriptions: string;
    getHomeworkSubscriptions: string;
  };
  questionnaire: {
    getTemplates: string;
    startTemplate: string;
    getSections: string;
    saveAnswers: string;
    submitAnswers: string;
    getProgress: string;
    getSectionByStep: string;
    getSectionAnswers: string;
  };
  landing: {
    getCourses: string;
    getCategories: string;
  };
  tutors: {
    getProfileId: string;
    getProfiles: string;
    getquestionnaireprofiles: string;
    getquestionnaireprofilebyid: string;
  };
  navigation: {
    sidenavigation: string;
    topnavigation: string;
  };
  subscribe: {
    subscribePlan: string; // POST
    verifySubscription: string; // GET
    subscribeStatus : string; // GET
    FreeSubscribePlan : string; // POST
  };
  contactus: {
    createTicket: string; // POST
    checkTicketStatus: string; // GET
    uploadAttachment: string; // POST
    getCategories: string; // GET
  };
  talentlms: {
    createUser: string; // POST
  };
  homework: {
    // Package Management
    getPackages: string; // GET
    getPackageById: string; // GET
    
    // Booking Management
    createBooking: string; // POST
    getMyBookings: string; // GET
    getBookingById: string; // GET
    
    // Available Slots
    getAvailableSlots: string; // GET
    getSlotById: string; // GET
    
    // Session Enrollments
    enrollInSession: string; // POST
    getMyEnrollments: string; // GET
    updateEnrollment: string; // PUT
    cancelEnrollment: string; // DELETE
    
    // User Stats
    getMyStats: string; // GET
  };
  booking: {
    createBooking: string; // POST
    getBooking: string; // GET
    getBookingDetails: string; // GET
    confirmBooking: string; // PUT
    completeBooking: string; // PUT
    updateBooking: string; // PUT
    cancelBooking: string; // DELETE
  };
  calendar: {
    getEvents: string; // GET (query params: start_date, end_date, view)
    getStats: string; // GET
  };
  sessions: {
    createGroupSession: string; // POST
    publishGroupSession: string; // PUT
    groupSessions: string;
    groupSessionCost: string;
    groupSessionPaymentIntent: string;
    groupSessionConfirmPayment: string;
    oneononeSession: string;
    oneononeSessionCost: string;
    oneononeSessionPaymentIntent: string;
    oneononeConfirmBooking: string;
  };
  professional: {
    services: string;
    myServices: string;
    servicePayment: string;
    yoodliCalculateCost: string;
    yoodliCreatePaymentIntent: string;
    yoodliConfirmPayment: string;
  };
    s3: {
    generatePresignedUrl: string;
    confirmUpload: string;
    processUpload: string;
    myFiles: string;
    downloadUrl: string;
    deleteFile: string;
    fileupload: (uploadType: string) => string;
  };
  referrals: {
    info: string;
    apply: string;
    generateUrl: string;
    creditsHistory: string;
    creditsExpiring: string;
    creditsSpend: string;
    leaderboard: string;
    trackClick: string;
    checkCode: string;
  };
  reviews:{
    createReview: '/user/booking/reviews', // POST
    gettutorReviews: string; // GET
  };
    payment: {
    history: string;
  };
  academics: {
    academics: string;
  };
    jobPostings: {
      getCategories: string;
      browse: string;
      getBySlug: string;
      create: string;
      update: string;
      myPostings: string;
      toggleFavorite: string;
      favorites: string;
    };
  browsetutoravailability: {
    getAvailableTutors: string; // GET
  }
}


// API Configuration
export const getApiConfig = (): ApiConfig => {
  const isProduction = process.env.NODE_ENV === 'production';
  const apiKey = process.env.REACT_APP_API_KEY;
  
  const getBaseUrl = (): string => {
    const envBaseUrl = process.env.REACT_APP_API_BASE_URL;
    
    if (!isProduction) {
      return envBaseUrl || 'http://localhost:3000';
    }
    
    if (typeof window !== 'undefined') {
      const currentHost = window.location.host;
      const currentProtocol = window.location.protocol;
      
      if (currentHost.includes('eduquencher.com')) {
        return `${currentProtocol}//${currentHost}:3000`;
      }
    }
    
    return envBaseUrl || 'https://eduquencher.com:3000';
  };
  
  const baseUrl = getBaseUrl();
  const mockMode = process.env.REACT_APP_MOCK_API === 'true';
  const timeout = parseInt(process.env.REACT_APP_API_TIMEOUT || '30000', 10);
  const environment = process.env.REACT_APP_ENVIRONMENT || 'development';
  const tenantId = process.env.REACT_APP_TENANT_ID || 'default';
  const appVersion = process.env.REACT_APP_APP_VERSION || '1.0.0';
  
  // Log environment info
  console.log('🔧 API Configuration:', {
    environment: isProduction ? 'production' : 'development',
    baseUrl,
    currentHost: typeof window !== 'undefined' ? window.location.host : 'server-side',
    hasApiKey: isProduction ? !!apiKey : 'not required in dev',
    mockMode
  });
  
  // Validate API key in production
  if (isProduction && !apiKey) {
    console.error('❌ REACT_APP_API_KEY required for production but not configured.');
  } else if (!isProduction) {
    console.log('🔧 Development mode - API key not required');
  }
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'x-tenant-id': tenantId,
    'x-app-version': appVersion,
    'x-environment': environment,
  };
  
  // Only add API key in production
  if (isProduction && apiKey) {
    headers['X-API-Key'] = apiKey;
  }
  
  return {
    baseUrl,
    timeout,
    retryAttempts: 3,
    retryDelay: 1000,
    mockMode,
    apiKey: isProduction ? apiKey : undefined,
    isProduction,
    headers,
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
    profile: '/user/profile',
    updateProfile: '/user/profile',
    changePassword: '/user/change-password',
    uploadAvatar: '/user/avatar',
  },
    jobPostings: {
      getCategories: '/jobs/categories',
      browse: '/jobs/browse',
      getBySlug: '/jobs/job/:job_slug',
      create: '/jobs/create',
      update: '/jobs/update/:job_posting_id',
      myPostings: '/jobs/my-postings',
      toggleFavorite: '/jobs/favorite/:job_posting_id',
      favorites: '/jobs/favorites',
    },
  courses: {
    list: '/user/explore/courses',
    detail: '/user/courses/:id',
    enroll: '/user/courses/:id/enroll',
    unenroll: '/user/courses/:id/unenroll',
    progress: '/user/courses/:id/progress',
    search: '/user/courses/search',
    categories: '/user/courses/categories',
  },
  instructor: {
    dashboard: '/user/instructor/dashboard',
    courses: '/user/instructor/courses',
    createCourse: '/user/instructor/courses',
    updateCourse: '/user/instructor/courses/:id',
    students: '/user/instructor/students',
    analytics: '/user/instructor/analytics',
  },
  admin: {
    dashboard: '/admin/dashboard',
    users: '/admin/users',
    courses: '/admin/courses',
    analytics: '/admin/analytics',
    settings: '/admin/settings',
  },
  payments: {
    methods: '/user/payments/methods',
    process: '/user/payments/process',
    history: '/user/payments/history',
    refund: '/user/payments/refund',
  },
  blogs: {
    list: '/user/blog',
    detail: '/user/blog/:slug',
    create: '/user/blog',
    update: '/user/blog/:slug',
    delete: '/user/blog/:slug',
    categories: '/user/blog/categories',
    featured: '/user/blog/featured',
    popular: '/user/blog/popular',
    byAuthor: '/user/blog/author/:authorId',
    like: '/user/blog/:slug/like',
    unlike: '/user/blog/:slug/unlike',
    save: '/user/blog/:slug/save',
    unsave: '/user/blog/:slug/unsave',
    search: '/user/blog/search',
    tags: '/user/blog/tags',
  },
  forum: {
    topics: '/user/forum/topics',
    topicDetails: '/user/forum/topics/:slug',
    topicComments: '/user/forum/topics/:slug/comments',
    updateTopic: '/user/forum/topics/:topicId',
    deleteTopic: '/user/forum/topics/:topicId',
    updateComment: '/user/forum/comments/:commentId',
    deleteComment: '/user/forum/comments/:commentId',
  },
  chats: {
    wsHealth: '/user/ws/health',
    chatHealth: '/user/chats/health',
    createOrFindChat: '/user/chats',
    listUserChats: '/user/chats', // Use query params: ?user_id=...&role=...
    getChatMessages: (chat_id: string) => `/user/chats/${chat_id}/messages`,
    sendMessage: (chat_id: string) => `/user/chats/${chat_id}/messages`,
    getOnlineUsersInChat: (chat_id: string) => `/user/chats/${chat_id}/online-users`,
    getUserOnlineStatus: (user_id: string) => `/user/users/${user_id}/status`,
    setUserStatus: (user_id: string) => `/user/users/${user_id}/status`,
    getAllOnlineUsers: '/user/online-users?include_details=true',
    getWebsocketStats: '/user/websocket/stats',
  },

  tutor: {
    // TUTOR PROFILE MANAGEMENT
    getProfile: '/user/booking/tutor/profile', // GET
    getAllMyTutorProfiles: '/user/booking/tutor/profiles', // GET
    createProfile: '/user/booking/tutor/profile', // POST
    updateProfile: '/user/booking/tutor/profile', // PUT
    deletemyprofile: '/user/booking/tutor/profile/:id', // DELETE



    // TUTOR AVAILABILITY MANAGEMENT
    getAvailability: '/user/booking/tutor/availability', // GET (query params)
    createAvailability: '/user/booking/tutor/availability', // POST


    // TUTOR BOOKING MANAGEMENT
    getBookings: '/user/booking/tutor/bookings', // GET
    details: "/booking/tutor/profile",
    filterOptions: "/tutors/filters",
    getProfileById: "/user/booking/learner/tutors/:id",
    getReviewsById: "/user/booking/learner/tutors/:id/reviews",
    getSessions: "/user/booking/sessions/group",
  },

  learner: {
    // LEARNER TUTOR DISCOVERY
    browseTutors: '/user/booking/learner/tutors', // GET (query params)


    // DETAILED TUTOR INFORMATION
    basicTutorProfile: '/user/booking/learner/tutors/:tutor_id', // GET
    comprehensiveTutorProfile: '/user/booking/learner/tutors/:tutor_id/profile', // GET
    tutorExpertise: '/user/booking/learner/tutors/:tutor_id/expertise', // GET
    tutorEducation: '/user/booking/learner/tutors/:tutor_id/education', // GET
    tutorReviews: '/user/booking/learner/tutors/:tutor_id/reviews', // GET (query params)
    tutorAvailabilityCalendar: '/user/booking/learner/tutors/:tutor_id/availability', // GET (query params)
    tutorGroupCourses: '/user/booking/learner/tutors/:tutor_id/group-courses', // GET (query params)

    learnerBooking: '/user/booking/learner/bookings', // GET
  },
  homework: {
    // Package Management
    getPackages: '/user/homework/packages', // GET
    getPackageById: '/user/homework/packages/:packageId', // GET
    
    // Booking Management
    createBooking: '/user/homework/bookings', // POST
    getMyBookings: '/user/homework/bookings', // GET
    getBookingById: '/user/homework/bookings/:bookingId', // GET
    
    // Available Slots
    getAvailableSlots: '/user/homework/slots', // GET
    getSlotById: '/user/homework/slots/:slotId', // GET
    
    // Session Enrollments
    enrollInSession: '/user/homework/enrollments', // POST
    getMyEnrollments: '/user/homework/enrollments', // GET
    updateEnrollment: '/user/homework/enrollments/:enrollmentId', // PUT
    cancelEnrollment: '/user/homework/enrollments/:enrollmentId', // DELETE
    
    // User Stats
    getMyStats: '/user/homework/stats', // GET
  },

  subscriptions: {
    getSubscriptions: '/user/subscriptions', // GET
    getHomeworkSubscriptions: '/user/homework/packages', // GET
  },

  questionnaire: {
    getTemplates: '/user/questionnaires/templates', // GET
    startTemplate: '/user/questionnaires/:templateId/start', // GET
    getSections: '/user/questionnaires/:uqId/sections', // GET
    saveAnswers: '/user/questionnaires/:uqId/answers', // POST
    submitAnswers: '/user/questionnaires/:uqId/complete', // POST
    getProgress: '/user/questionnaires/:uqId/progress', // GET
    getSectionByStep: '/user/questionnaires/:uqId/sections/:stepkey', // GET
    getSectionAnswers: '/user/questionnaires/:uqId/sections/:stepkey/answers', // GET
  },

  landing: {
    getCourses: '/user/explore/courses', // GET
    getCategories: '/user/explore/categories', // GET
  },

  tutors: {
    getProfileId: '/user/explore/tutors/profile/:id', // GET
    getProfiles: '/user/explore/tutors/profiles', // GET
    getquestionnaireprofiles: '/user/explore/tutors/questionnaire-profiles', // GET
    getquestionnaireprofilebyid: '/user/explore/tutors/questionnaire-profiles/:id', // GET
  },

  navigation: {
    sidenavigation: '/user/navigation?navType=side',
    topnavigation: '/user/navigation?navType=top'
  },

  subscribe: {
    subscribePlan: '/user/recurring/subscribe-recurring', // POST
    verifySubscription: '/user/subscription-details', // GET
    subscribeStatus : '/user/subscription-plans/status', // GET
    FreeSubscribePlan :'/user/subscription-plans/select-plan', // POST
  },

  contactus: {
    createTicket: '/contact-us', // POST
    checkTicketStatus: '/contact-us/status/:ticket_id', // GET
    uploadAttachment: '/contact-us/upload', // POST
    getCategories: '/contact-us/categories', // GET
  },


  talentlms: {
    createUser: '/talentlms/user', // POST
  },

  booking: {
    createBooking: '/user/booking/create', // POST
    getBooking: '/user/booking/:booking_id', // GET
    getBookingDetails: '/user/booking/bookings/:booking_id', // GET
    confirmBooking: '/user/booking/bookings/:booking_id/confirm', // PUT
    cancelBooking: '/user/booking/bookings/:booking_id/cancel', // PUT
    completeBooking: '/user/booking/bookings/:booking_id/complete', // PUT
    updateBooking: '/user/booking/:booking_id', // PUT
  },

  calendar: {
    getEvents: '/user/booking/calendar/events', // GET (query params: start_date, end_date, view)
    getStats: '/user/booking/calendar/stats', // GET
  },

  sessions: {
    createGroupSession: '/user/booking/sessions/group', // POST
    publishGroupSession: '/user/booking/sessions/:group_session_id/publish', // PUT
    groupSessions: "/user/explore/tutors/group-sessions",
    groupSessionCost: "/user/booking/learner/booking/group-session/calculate-cost",
    groupSessionPaymentIntent: "/user/booking/learner/booking/group-session/create-payment-intent",
    groupSessionConfirmPayment: "/user/booking/learner/booking/group-session/confirm-payment",

    oneononeSession: "/user/booking/learner/booking/one-on-one-session",
    oneononeSessionCost: "/user/booking/learner/booking/calculate-cost",
    oneononeSessionPaymentIntent: "/user/booking/learner/booking/create-payment-intent",
    oneononeConfirmBooking: "/user/booking/learner/booking/confirm-payment",
  },
  professional: {
    services: '/user/professional/professional/services', // GET
    myServices: '/user/professional/professional/my-services', // GET
    servicePayment: '/user/professional/professional/service-payment', // POST
    yoodliCalculateCost: '/user/professional/professional/yoodli/calculate-cost', // POST
    yoodliCreatePaymentIntent: '/user/professional/professional/yoodli/create-payment-intent', // POST
    yoodliConfirmPayment: '/user/professional/professional/yoodli/confirm-payment', // POST
  },
  s3: {
  generatePresignedUrl: '/api/upload/presigned-url',
  confirmUpload: '/api/upload/confirm-upload',
  processUpload: '/api/upload/process-upload',
  myFiles: '/api/upload/my-files',
  downloadUrl: '/api/upload/download-url',
  deleteFile: '/api/upload/delete/:fileKey',
  fileupload: (uploadType: string) => `/api/upload/files-upload?uploadType=${encodeURIComponent(uploadType)}`
  },

  referrals: {
    info: '/user/referral/info',
    apply: '/user/referral/apply',
    generateUrl: '/user/referral/generate-url',
    creditsHistory: '/user/referral/credits/history',
    creditsExpiring: '/user/referral/credits/expiring',
    creditsSpend: '/user/referral/credits/spend',
    leaderboard: '/user/referral/leaderboard',
    trackClick: '/user/referral/track-click',
    checkCode: '/user/referral/check-code/:referral_code',
  },


  reviews: {
    createReview: '/user/booking/reviews', // POST
    gettutorReviews: '/user/booking/reviews/:tutor_id', // GET
  },

  payment: {
    history: '/user/booking/learner/payments/history', 
  },


  academics: {
    academics:'/user/explore/academics',
  },
  browsetutoravailability: {
    getAvailableTutors: '/user/explore/tutors/availability', // GET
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
export const initializeApi = (): void => {
  try {
    const config = getApiConfig();
    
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
