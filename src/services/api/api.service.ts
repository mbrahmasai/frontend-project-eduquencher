import { getApiConfig, API_ENDPOINTS, buildEndpoint } from '../../config/api/api.config';
import { useAuth } from '../../context/AuthContext';

// Global variable to track API error maintenance state
let apiErrorMaintenanceTriggered = false;
let maintenanceTimeoutId: NodeJS.Timeout | null = null;

// Function to trigger API error maintenance
const triggerApiErrorMaintenance = (error: any) => {
  // Check if API error maintenance is enabled
  const isApiErrorMaintenanceEnabled = process.env.REACT_APP_API_ERROR_MAINTENANCE === 'true';
  
  if (!isApiErrorMaintenanceEnabled) {
    console.log('🔧 API Error Maintenance is disabled via environment variable');
    return false;
  }

  // Only trigger for severe server issues
  if (!shouldTriggerMaintenance(error)) {
    console.log('🔧 API Error does not warrant maintenance page:', {
      status: error?.response?.status,
      type: error?.code || 'HTTP_ERROR',
      hasResponse: !!error?.response,
      message: error?.message?.substring(0, 100) + '...'
    });
    return false;
  }

  if (!apiErrorMaintenanceTriggered) {
    apiErrorMaintenanceTriggered = true;
    
    // Set global state for maintenance detection
    (window as any).__API_ERROR_MAINTENANCE_TRIGGERED__ = true;
    
    console.log('🚨 Severe API Error detected - triggering maintenance page:', {
      status: error?.response?.status,
      type: error?.code || 'HTTP_ERROR',
      message: error?.message?.substring(0, 100) + '...',
      reason: 'Server infrastructure issue detected'
    });
    
    // Clear any existing timeout
    if (maintenanceTimeoutId) {
      clearTimeout(maintenanceTimeoutId);
    }
    
    // Auto-clear after 5 minutes
    maintenanceTimeoutId = setTimeout(() => {
      apiErrorMaintenanceTriggered = false;
      (window as any).__API_ERROR_MAINTENANCE_TRIGGERED__ = false;
      console.log('⏰ API Error Maintenance auto-cleared after timeout');
    }, 5 * 60 * 1000);
    
    // Reload the page to trigger maintenance wrapper check
    window.location.reload();
    return true;
  }
  return false;
};

// Function to check if an error should trigger maintenance
const shouldTriggerMaintenance = (error: any): boolean => {
  // Only trigger maintenance for severe server issues, not regular API errors
  
  // 1. Server completely down (5xx errors)
  if (error?.response?.status >= 500 && error?.response?.status < 600) {
    // But exclude certain 5xx errors that are business logic errors
    const excludedServerErrors = [
      502, // Bad Gateway - might be temporary
      504, // Gateway Timeout - might be temporary
    ];
    
    if (!excludedServerErrors.includes(error.response.status)) {
      return true;
    }
  }
  
  // 2. Network connectivity issues (no internet/server unreachable)
  if (error?.code === 'NETWORK_ERROR' || error?.message?.includes('Network Error')) {
    return true;
  }
  
  // 3. Complete connection failure (server unreachable)
  if (error?.message?.includes('Failed to fetch') && !error?.response) {
    return true;
  }
  
  // 4. DNS resolution failures
  if (error?.message?.includes('ERR_NAME_NOT_RESOLVED')) {
    return true;
  }
  
  // 5. Connection timeout (server not responding)
  if (error?.name === 'AbortError') {
    return true;
  }
  
  // DO NOT trigger maintenance for:
  // - 400 Bad Request (client error)
  // - 401 Unauthorized (auth issue)
  // - 403 Forbidden (permission issue)
  // - 404 Not Found (resource not found)
  // - 422 Validation Error (form validation)
  // - 502 Bad Gateway (temporary load balancer issue)
  // - 504 Gateway Timeout (temporary timeout)
  // - Any error with a proper response body (business logic errors)
  
  return false;
};

class ApiService {





  // =============================
  // Tutor Job Postings APIs
  // =============================
  async getJobCategories() {
    return this.request(API_ENDPOINTS.jobPostings.getCategories);
  }

  async browseJobPostings(params?: Record<string, any>) {
    let endpoint = API_ENDPOINTS.jobPostings.browse;
    if (params) {
      const query = new URLSearchParams(params).toString();
      endpoint += `?${query}`;
    }
    return this.request(endpoint);
  }

  async getJobPostingBySlug(job_slug: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.jobPostings.getBySlug, { job_slug });
    return this.request(endpoint);
  }

  async createJobPosting(data: any, token: string) {
    return this.request(API_ENDPOINTS.jobPostings.create, {
      method: 'POST',
      body: JSON.stringify(data),
    }, token);
  }

  async updateJobPosting(job_posting_id: string, data: any, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.jobPostings.update, { job_posting_id });
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    }, token);
  }

  async getMyJobPostings(token: string, params?: Record<string, any>) {
    let endpoint = API_ENDPOINTS.jobPostings.myPostings;
    if (params) {
      const query = new URLSearchParams(params).toString();
      endpoint += `?${query}`;
    }
    return this.request(endpoint, {}, token);
  }

  async toggleFavoriteJobPosting(job_posting_id: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.jobPostings.toggleFavorite, { job_posting_id });
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify({}),
    }, token);
  }

  async getFavoriteJobPostings(token: string, params?: Record<string, any>) {
    let endpoint = API_ENDPOINTS.jobPostings.favorites;
    if (params) {
      const query = new URLSearchParams(params).toString();
      endpoint += `?${query}`;
    }
    return this.request(endpoint, {}, token);
  }

  private config: any;
  private baseUrl: string = '';

  initialize() {
    this.config = getApiConfig();
    this.baseUrl = this.config.baseUrl;
  }

  private getHeaders(token?: string): Record<string, string> {
    let headers: Record<string, string> = {
      ...this.config.headers,
    };

    // Add authorization token if provided
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // API key is already included in config.headers if needed (production only)
    return headers;
  }

    // const {user, apiUser, accessToken} = useAuth();

  async request<T = any>(endpoint: string, options: RequestInit = {}, token?: string): Promise<T> {
    if (!this.config) {
      this.initialize();
    }

    const url = `${this.baseUrl}${endpoint}`;
    
    // Get headers with API key included (if production)
    let defaultHeaders = this.getHeaders(token);
    
    // Only set Content-Type to application/json if not sending FormData
    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body !== undefined) {
      defaultHeaders['Content-Type'] = 'application/json';
    } else {
      // Remove Content-Type if no body or FormData
      delete defaultHeaders['Content-Type'];
    }

    // Log request info
    console.log('🚀 API Request:', {
      method: options.method || 'GET',
      url,
      environment: this.config.isProduction ? 'production' : 'development',
      hasApiKey: this.config.isProduction ? !!this.config.apiKey : 'not required in dev',
    });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

      const response = await fetch(url, {
        ...options,
        headers: {
          ...defaultHeaders,
          ...options.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        // Enhanced error handling for API key issues
        if (this.config.isProduction) {
          if (response.status === 401) {
            console.error('🔒 Unauthorized - API Key may be invalid');
          } else if (response.status === 403) {
            console.error('🚫 Forbidden - API Key may be missing or invalid');
          }
        }
        
        const errorText = await response.text();
        console.error('❌ API Error:', {
          status: response.status,
          url,
          environment: this.config.isProduction ? 'production' : 'development',
          response: errorText
        });
        
        const error = new Error(`HTTP error! status: ${response.status}, response: ${errorText}`);
        (error as any).response = response;
        
        // Only trigger maintenance for severe server issues, not regular API errors
        triggerApiErrorMaintenance(error);
        
        throw error;
      }

      const data = await response.json();
      console.log('✅ API Response:', {
        status: response.status,
        url,
        environment: this.config.isProduction ? 'production' : 'development'
      });
      
      return data;
    } catch (error) {
      console.error('❌ Network Error:', {
        url,
        environment: this.config?.isProduction ? 'production' : 'development',
        error: error
      });
      
      // Only trigger maintenance for severe connectivity issues, not regular errors
      triggerApiErrorMaintenance(error);
      
      throw error;
    }
  }


  // =============================
  // Authentication APIs
  // =============================
  async login(email: string, password: string) {
    return this.request(API_ENDPOINTS.auth.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role?: string;
  }) {
    return this.request(API_ENDPOINTS.auth.register, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    return this.request(API_ENDPOINTS.auth.logout, {
      method: 'POST',
    });
  }



  // =============================
  // User APIs
  // =============================
  async getProfile(token: string) {
    return this.request(API_ENDPOINTS.users.profile, {}, token);
  }

  async updateProfile(profileData: any, token: string) {
    console.log('Updating profile with data:', profileData);
    return this.request(API_ENDPOINTS.users.updateProfile, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }, token);
  }


  //==================================
  // Homework APIs - Complete Module
  //====================================

  // =============================
  // Package Management
  // =============================
  
  /**
   * Get all available homework packages
   * @returns Promise with packages list
   */
  async getHomeworkPackages() {
    return this.request(API_ENDPOINTS.homework.getPackages, {});
  }

  /**
   * Get specific homework package by ID
   * @param packageId - UUID of the homework package
   * @returns Promise with package details
   */
  async getHomeworkPackageById(packageId: string) {
    const endpoint = API_ENDPOINTS.homework.getPackageById.replace(':packageId', packageId);
    return this.request(endpoint, {});
  }

  // =============================
  // Booking Management
  // =============================
  
  /**
   * Create new homework package booking with payment
   * @param bookingData - Booking and payment information
   * @param token - Firebase JWT token
   * @returns Promise with booking confirmation
   */
  async createHomeworkBooking(bookingData: {
    package_id: string;
    grade_level: 'elementary' | 'middle' | 'high' | 'college';
    subject: 'math' | 'english' | 'science' | 'history' | 'sat_act' | 'other';
    needs_test_prep?: boolean;
    preferred_days?: string[];
    additional_notes?: string;
    payment_method_id: string;
  }, token: string) {
    return this.request(API_ENDPOINTS.homework.createBooking, {
      method: 'POST',
      body: JSON.stringify(bookingData),
    }, token);
  }

  /**
   * Get all homework bookings for authenticated user
   * @param token - Firebase JWT token
   * @returns Promise with user's bookings
   */
  async getMyHomeworkBookings(token: string) {
    return this.request(API_ENDPOINTS.homework.getMyBookings, {}, token);
  }

  /**
   * Get specific homework booking by ID
   * @param bookingId - UUID of the booking
   * @param token - Firebase JWT token
   * @returns Promise with booking details
   */
  async getHomeworkBookingById(bookingId: string, token: string) {
    const endpoint = API_ENDPOINTS.homework.getBookingById.replace(':bookingId', bookingId);
    return this.request(endpoint, {}, token);
  }

  // =============================
  // Available Slots
  // =============================
  
  /**
   * Get available homework session slots with optional filters
   * @param filters - Optional filters for slots
   * @returns Promise with available slots
   */
  async getAvailableSlots(filters?: {
    room_type?: 'math' | 'english' | 'science' | 'sat_act';
    date?: string; // YYYY-MM-DD format
    start_date?: string;
    end_date?: string;
  }) {
    let endpoint = API_ENDPOINTS.homework.getAvailableSlots;
    
    if (filters && Object.keys(filters).length > 0) {
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) queryParams.append(key, value);
      });
      endpoint += `?${queryParams.toString()}`;
    }
    
    return this.request(endpoint, {});
  }

  /**
   * Get specific homework slot by ID
   * @param slotId - UUID of the slot
   * @returns Promise with slot details
   */
  async getHomeworkSlotById(slotId: string) {
    const endpoint = API_ENDPOINTS.homework.getSlotById.replace(':slotId', slotId);
    return this.request(endpoint, {});
  }

  // =============================
  // Session Enrollments
  // =============================
  
  /**
   * Enroll in a homework session using existing booking
   * @param enrollmentData - Enrollment information
   * @param token - Firebase JWT token
   * @returns Promise with enrollment confirmation
   */
  async enrollInHomeworkSession(enrollmentData: {
    homework_booking_id: string;
    slot_id: string;
    student_notes?: string;
  }, token: string) {
    return this.request(API_ENDPOINTS.homework.enrollInSession, {
      method: 'POST',
      body: JSON.stringify(enrollmentData),
    }, token);
  }

  /**
   * Get all homework session enrollments for authenticated user
   * @param token - Firebase JWT token
   * @param filters - Optional filters
   * @returns Promise with user's enrollments
   */
  async getMyHomeworkEnrollments(token: string, filters?: {
    status?: 'scheduled' | 'confirmed' | 'attended' | 'missed' | 'cancelled';
    upcoming?: boolean;
  }) {
    let endpoint = API_ENDPOINTS.homework.getMyEnrollments;
    
    if (filters && Object.keys(filters).length > 0) {
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) queryParams.append(key, value.toString());
      });
      endpoint += `?${queryParams.toString()}`;
    }
    
    return this.request(endpoint, {}, token);
  }

  /**
   * Update homework enrollment (notes, rating, etc.)
   * @param enrollmentId - UUID of the enrollment
   * @param updateData - Data to update
   * @param token - Firebase JWT token
   * @returns Promise with updated enrollment
   */
  async updateHomeworkEnrollment(enrollmentId: string, updateData: {
    student_notes?: string;
    session_rating?: number; // 1-5 rating
  }, token: string) {
    const endpoint = API_ENDPOINTS.homework.updateEnrollment.replace(':enrollmentId', enrollmentId);
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    }, token);
  }

  /**
   * Cancel homework session enrollment
   * @param enrollmentId - UUID of the enrollment
   * @param token - Firebase JWT token
   * @returns Promise with cancellation confirmation
   */
  async cancelHomeworkEnrollment(enrollmentId: string, token: string) {
    const endpoint = API_ENDPOINTS.homework.cancelEnrollment.replace(':enrollmentId', enrollmentId);
    return this.request(endpoint, {
      method: 'DELETE',
    }, token);
  }

  // =============================
  // User Statistics
  // =============================
  
  /**
   * Get comprehensive homework statistics for authenticated user
   * @param token - Firebase JWT token
   * @returns Promise with user's homework stats
   */
  async getMyHomeworkStats(token: string) {
    return this.request(API_ENDPOINTS.homework.getMyStats, {}, token);
  }


  async getHomeworkStats(token?: string) {
    return this.request(API_ENDPOINTS.homework.getHomeworkStats, {}, token);
  }
  // =============================
  // Course APIs
  // =============================

  // Courses API (supports explore query params)
  async getCourses(params?: {
    page?: number;
    limit?: number;
    level?: string;
    categoryId?: string;
    search?: string;
  }) {
    let endpoint = API_ENDPOINTS.courses.list;
    if (params) {
      const query = new URLSearchParams();
      if (params.page !== undefined) query.append('page', String(params.page));
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      if (params.level) query.append('level', params.level);
      if (params.categoryId) query.append('categoryId', params.categoryId);
      if (params.search) query.append('search', params.search);
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint);
  }

  async getCourse(id: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.courses.detail, { id });
    return this.request(endpoint);
  }

  async enrollInCourse(courseId: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.courses.enroll, { id: courseId });
    return this.request(endpoint, {
      method: 'POST',
    });
  }


  // =============================
  // Blog APIs
  // =============================

  async getBlogs(token: string) {
    return this.request(API_ENDPOINTS.blogs.list, {}, token);
  }
  async getBlogDetails(slug: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.blogs.detail, { slug: slug });
    return this.request(endpoint, {}, token);
  }

  // Get blogs by category and filters
  async getBlogsByCategory(params: {
    category_id?: string;
    is_public?: boolean;
    limit?: number;
    offset?: number;
  }, token: string) {
    // Build query string from params
    const query = new URLSearchParams();
    if (params.category_id) query.append('category_id', params.category_id);
    if (params.is_public !== undefined) query.append('is_public', String(params.is_public));
    if (params.limit !== undefined) query.append('limit', String(params.limit));
    if (params.offset !== undefined) query.append('offset', String(params.offset));
    const endpoint = `${API_ENDPOINTS.blogs.list}?${query.toString()}`;
    return this.request(endpoint, {}, token);
  }

  // Get blog categories
  async getBlogCategories(token: string) {
    return this.request(API_ENDPOINTS.blogs.categories, {}, token);
  }

  // Create a new blog
  async createBlog(blogData: any, token: string) {
    return this.request(API_ENDPOINTS.blogs.create, {
      method: 'POST',
      body: JSON.stringify(blogData),
    }, token);
  }

  // =============================
  // Forum APIs
  // =============================
  async createForumTopic(topicData: any, token: string) {
    return this.request(API_ENDPOINTS.forum.topics, {
      method: 'POST',
      body: JSON.stringify(topicData),
    }, token);
  }


  // Forum: Get topic details by slug
  async getForumTopicDetails(topicSlug: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.forum.topicDetails, { slug: topicSlug });
    return this.request(endpoint, {}, token);
  }

  // Forum: Get all topics
  async getForumTopics(token: string) {
    return this.request(API_ENDPOINTS.forum.topics, {}, token);
  }

    // Forum: Update a topic
  async updateForumTopic(topicId: string, topicData: any, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.forum.updateTopic, { topicId });
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(topicData),
    }, token);
  }

  // Forum: Delete a topic
  async deleteForumTopic(topicId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.forum.deleteTopic, { topicId });
    return this.request(endpoint, {
      method: 'DELETE',
    }, token);
  }

  // =============================
  // Forum comment APIs
  // =============================

  // Forum: Post a comment to a topic
  async postForumTopicComment(topicSlug: string, commentData: any, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.forum.topicComments, { slug: topicSlug });
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(commentData),
    }, token);
  }

  // Forum: Get comments for a topic
  async getForumTopicComments(topicSlug: string, token: string) {
    return this.request(API_ENDPOINTS.forum.topicComments, {}, token);
  }

    // Forum: Update a comment
  async updateForumComment(commentId: string, commentData: any, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.forum.updateComment, { commentId });
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(commentData),
    }, token);
  }

  // Forum: Delete a comment
  async deleteForumComment(commentId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.forum.deleteComment, { commentId });
    return this.request(endpoint, {
      method: 'DELETE',
      body: JSON.stringify({}),
    }, token);
  }


  // =============================
  // Chat APIs
  // =============================
  // =============================
  // Chat Messaging Complete - API & WebSocket Testing
  // =============================

  // Health Check - WebSocket Service
  async chatWsHealthCheck() {
    return this.request(API_ENDPOINTS.chats.wsHealth, { method: 'GET' });
  }

  // Health Check - Chat API
  async chatApiHealthCheck() {
    return this.request(API_ENDPOINTS.chats.chatHealth, { method: 'GET' });
  }

  // Create or Find Chat
  async createOrFindChat(learner_id: string, tutor_id: string, token?: string) {
    return this.request(API_ENDPOINTS.chats.createOrFindChat, {
      method: 'POST',
      body: JSON.stringify({ learner_id, tutor_id })
    }, token);
  }

  // List User Chats
  async listUserChats(user_id: string, role: 'learner' | 'tutor', token?: string) {
    const endpoint = `${API_ENDPOINTS.chats.listUserChats}?user_id=${user_id}&role=${role}`;
    return this.request(endpoint, { method: 'GET' }, token);
  }

  // Get Chat Messages
  async getChatMessagesRest(chat_id: string, limit = 50, offset = 0, token?: string) {
    const endpoint = `${API_ENDPOINTS.chats.getChatMessages(chat_id)}?limit=${limit}&offset=${offset}`;
    return this.request(endpoint, { method: 'GET' }, token);
  }

  // Send Text Message
  async sendTextMessage(chat_id: string, sender_id: string, message: string, message_type = 'text', token?: string) {
    return this.request(API_ENDPOINTS.chats.sendMessage(chat_id), {
      method: 'POST',
      body: JSON.stringify({ sender_id, message, message_type })
    }, token);
  }

  // Send Booking Message
  async sendBookingMessage(chat_id: string, sender_id: string, message: string, meta: any, token?: string) {
    return this.request(API_ENDPOINTS.chats.sendMessage(chat_id), {
      method: 'POST',
      body: JSON.stringify({ sender_id, message, message_type: 'booking', meta })
    }, token);
  }

  // Send Payment Message
  async sendPaymentMessage(chat_id: string, sender_id: string, message: string, meta: any, token?: string) {
    return this.request(API_ENDPOINTS.chats.sendMessage(chat_id), {
      method: 'POST',
      body: JSON.stringify({ sender_id, message, message_type: 'payment', meta })
    }, token);
  }

  // Send System Message
  async sendSystemMessage(chat_id: string, message: string, meta: any, token?: string) {
    return this.request(API_ENDPOINTS.chats.sendMessage(chat_id), {
      method: 'POST',
      body: JSON.stringify({ sender_id: 'system', message, message_type: 'system', meta })
    }, token);
  }

  // Get Online Users in Chat
  async getOnlineUsersInChat(chat_id: string, token?: string) {
    return this.request(API_ENDPOINTS.chats.getOnlineUsersInChat(chat_id), { method: 'GET' }, token);
  }

  // Get User Online Status
  async getUserOnlineStatus(user_id: string, token?: string) {
    return this.request(API_ENDPOINTS.chats.getUserOnlineStatus(user_id), { method: 'GET' }, token);
  }

  // Set User Status Manually
  async setUserStatus(user_id: string, status: string, message = '', token?: string) {
    return this.request(API_ENDPOINTS.chats.setUserStatus(user_id), {
      method: 'POST',
      body: JSON.stringify({ status, message })
    }, token);
  }

  // Get All Online Users
  async getAllOnlineUsers(token?: string) {
    return this.request(API_ENDPOINTS.chats.getAllOnlineUsers, { method: 'GET' }, token);
  }

  // Get WebSocket Statistics
  async getWebsocketStats(token?: string) {
    return this.request(API_ENDPOINTS.chats.getWebsocketStats, { method: 'GET' }, token);
  }

  // =============================
  // Tutor Profile Management APIs
  // =============================
  async getAllMyTutorProfiles(token: string) {
    return this.request(API_ENDPOINTS.tutor.getAllMyTutorProfiles, {}, token);
  }

  async createTutorProfile(profileData: any, token: string) {
    return this.request(API_ENDPOINTS.tutor.createProfile, {
      method: 'POST',
      body: JSON.stringify(profileData),
    }, token);
  }

  async updateTutorProfile(profileData: any, token: string) {
    return this.request(API_ENDPOINTS.tutor.updateProfile, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }, token);
  }
  async deleteTutorProfile(profileId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.tutor.deletemyprofile, { id: profileId });
    return this.request(endpoint, {
      method: 'DELETE',
    }, token);
  }

  // =============================
  // Tutor Availability Management APIs
  // =============================
  async getTutorAvailability(params: {
    is_booked?: boolean;
    start_date?: string;
    end_date?: string;
    subject?: string;
    page?: number;
    limit?: number;
  }, token: string) {
    let endpoint = API_ENDPOINTS.tutor.getAvailability;
    if (params) {
      const query = new URLSearchParams();
      if (params.is_booked !== undefined) query.append('is_booked', String(params.is_booked));
      if (params.start_date) query.append('start_date', params.start_date);
      if (params.end_date) query.append('end_date', params.end_date);
      if (params.subject) query.append('subject', params.subject);
      if (params.page !== undefined) query.append('page', String(params.page));
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }

  async createTutorAvailability(slotData: any, token: string) {
    return this.request(API_ENDPOINTS.tutor.createAvailability, {
      method: 'POST',
      body: JSON.stringify(slotData),
    }, token);
  }

  // =============================
  // Tutor Booking Management APIs
  // =============================
  async getTutorBookings(token: string) {
    return this.request(API_ENDPOINTS.tutor.getBookings, {}, token);
  }

  // =============================
  // Learner Tutor Discovery APIs
  // =============================
  async browseTutors(params: {
    subject?: string;
    min_rating?: number;
    max_rate?: number;
    language?: string;
    page?: number;
    limit?: number;
  }, token: string) {
    let endpoint = API_ENDPOINTS.learner.browseTutors;
    if (params) {
      const query = new URLSearchParams();
      if (params.subject) query.append('subject', params.subject);
      if (params.min_rating !== undefined) query.append('min_rating', String(params.min_rating));
      if (params.max_rate !== undefined) query.append('max_rate', String(params.max_rate));
      if (params.language) query.append('language', params.language);
      if (params.page !== undefined) query.append('page', String(params.page));
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }

  // =============================
  // Detailed Tutor Information APIs
  // =============================
  async getBasicTutorProfile(tutorId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.learner.basicTutorProfile, { tutor_id: tutorId });
    return this.request(endpoint, {}, token);
  }

  async getComprehensiveTutorProfile(tutorId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.learner.comprehensiveTutorProfile, { tutor_id: tutorId });
    return this.request(endpoint, {}, token);
  }

  async getTutorExpertise(tutorId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.learner.tutorExpertise, { tutor_id: tutorId });
    return this.request(endpoint, {}, token);
  }

  async getTutorEducation(tutorId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.learner.tutorEducation, { tutor_id: tutorId });
    return this.request(endpoint, {}, token);
  }

  async getTutorReviews(tutorId: string, params: {
    page?: number;
    limit?: number;
    rating_filter?: number;
  }, token: string) {
    let endpoint = buildEndpoint(API_ENDPOINTS.learner.tutorReviews, { tutor_id: tutorId });
    if (params) {
      const query = new URLSearchParams();
      if (params.page !== undefined) query.append('page', String(params.page));
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      if (params.rating_filter !== undefined) query.append('rating_filter', String(params.rating_filter));
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }

  async getTutorAvailabilityCalendar(tutorId: string, params: {
    start_date?: string;
    end_date?: string;
    subject?: string;
    view?: string;
  }, token: string) {
    let endpoint = buildEndpoint(API_ENDPOINTS.learner.tutorAvailabilityCalendar, { tutor_id: tutorId });
    if (params) {
      const query = new URLSearchParams();
      if (params.start_date) query.append('start_date', params.start_date);
      if (params.end_date) query.append('end_date', params.end_date);
      if (params.subject) query.append('subject', params.subject);
      if (params.view) query.append('view', params.view);
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }

  async getTutorGroupCourses(tutorId: string, params: {
    subject?: string;
    difficulty_level?: string;
    page?: number;
    limit?: number;
  }, token: string) {
    let endpoint = buildEndpoint(API_ENDPOINTS.learner.tutorGroupCourses, { tutor_id: tutorId });
    if (params) {
      const query = new URLSearchParams();
      if (params.subject) query.append('subject', params.subject);
      if (params.difficulty_level) query.append('difficulty_level', params.difficulty_level);
      if (params.page !== undefined) query.append('page', String(params.page));
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }

  async getLearnerBookings(token: string, filters?: {
    status?: string;
    session_type?: string;
    scheduled_at?: string;
  }) {
    let endpoint = API_ENDPOINTS.learner.learnerBooking;
    if (filters) {
      const query = new URLSearchParams();
      if (filters.status) query.append('status', filters.status);
      if (filters.session_type) query.append('session_type', filters.session_type);
      if (filters.scheduled_at) query.append('scheduled_at', filters.scheduled_at);
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }


  // =============================
  // Questionnaire APIs
  // =============================
  async getQuestionnaireTemplates(token: string) {
    return this.request(API_ENDPOINTS.questionnaire.getTemplates, {}, token);
  }

  async startQuestionnaireTemplate(templateId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.startTemplate, { templateId });
    return this.request(endpoint, {}, token);
  }

  async getQuestionnaireSections(uqId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.getSections, { uqId });
    return this.request(endpoint, {}, token);
  }

  async saveQuestionnaireAnswers(uqId: string, answers: any, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.saveAnswers, { uqId });
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(answers),
    }, token);
  }

  async submitQuestionnaireAnswers(uqId: string, answers: any, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.submitAnswers, { uqId });
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(answers),
    }, token);
  }

  // =============================
  // Questionnaire Progress & Sections APIs
  // =============================

  async getQuestionnaireProgress(uqId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.getProgress, { uqId });
    return this.request(endpoint, {}, token);
  }

  async getQuestionnaireSectionByStep(uqId: string, stepkey: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.getSectionByStep, { uqId, stepkey });
    return this.request(endpoint, {}, token);
  }

  async getQuestionnaireSectionAnswers(uqId: string, stepkey: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.questionnaire.getSectionAnswers, { uqId, stepkey });
    return this.request(endpoint, {}, token);
  }

  // =============================
  // Explore (Landing/Tutors) APIs
  // =============================
  async getLandingCourses(token: string, params?: Record<string, any>) {
    let endpoint = API_ENDPOINTS.landing.getCourses;
    if (params) {
      const query = new URLSearchParams(params).toString();
      endpoint += `?${query}`;
    }
    return this.request(endpoint, {}, token);
  }

  async getLandingCategories(token: string) {
    return this.request(API_ENDPOINTS.landing.getCategories);
  }

  //getProfileId
  async getProfileId(id: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.tutors.getProfileId, { id });
    return this.request(endpoint);
  }

  async getProfiles() {
    return this.request(API_ENDPOINTS.tutors.getProfiles);
  }

  async gettutorquestionnaireprofiles(params?: Record<string, any>) {
    let endpoint = API_ENDPOINTS.tutors.getquestionnaireprofiles;
    if (params) {
      const query = new URLSearchParams(params).toString();
      endpoint += `?${query}`;
    }
    return this.request(endpoint);
  }

  async gettutorquestionnaireprofilebyid(id: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.tutors.getquestionnaireprofilebyid, { id });
    return this.request(endpoint);
  }

  // async getmyTutorsProfiles(token: string, params?: Record<string, any>) {
  //   let endpoint = API_ENDPOINTS.tutor.ge;
  //   if (params) {
  //     const query = new URLSearchParams(params).toString();
  //     endpoint += `?${query}`;
  //   }
  //   return this.request(endpoint, {}, token);
  // }

  // =============================
  // Subscriptions APIs
  // =============================
  async getSubscriptions(token: string) {
    return this.request(API_ENDPOINTS.subscriptions.getSubscriptions, {}, token);
  }

  async getHomeworkSubscriptions() {
    return this.request(API_ENDPOINTS.subscriptions.getHomeworkSubscriptions);
  }

  async getSubscriptionStatus(token: string) {
    return this.request(API_ENDPOINTS.subscriptions.getSubscriptions, {}, token);
  }

  async selectFreeSubscriptionPlan(planId: string, token: string) {
    return this.request(API_ENDPOINTS.subscribe.FreeSubscribePlan, {
      method: 'POST',
      body: JSON.stringify({ plan_id: planId }),
    }, token);
  }

  

  // =============================
  // Navigation APIs
  // =============================
  async getSideNavigation(token: string) {
    return this.request(API_ENDPOINTS.navigation.sidenavigation, {}, token);
  }

  async getTopNavigation(token: string) {
    return this.request(API_ENDPOINTS.navigation.topnavigation, {}, token);
  }


  // =============================
  // Subscription Management APIs
  // =============================
  async subscribePlan(body: any, token: string) {
    return this.request(API_ENDPOINTS.subscribe.subscribePlan, {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);
  }





  // =============================
  // Contact Us APIs
  // =============================
  async createContactTicket(ticketData: any, token?: string) {
    return this.request(API_ENDPOINTS.contactus.createTicket, {
      method: 'POST',
      body: JSON.stringify(ticketData),
    }, token);
  }
  async checkTicketStatus(ticketId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.contactus.checkTicketStatus, { ticket_id: ticketId });
    return this.request(endpoint, {}, token);
  }
  async uploadContactAttachment(file: File, token: string) {
    const formData = new FormData();
    formData.append('file', file);

    return this.request(API_ENDPOINTS.contactus.uploadAttachment, {
      method: 'POST',
      body: formData,
    }, token);
  }

  async getContactCategories(token: string) {
    return this.request(API_ENDPOINTS.contactus.getCategories, {}, token);
  }

  // =============================
  // Bookings
  // =============================





  // =============================
  // Bookings APIs
  // =============================

  async getBookingDetails(bookingId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.booking.getBookingDetails, { booking_id: bookingId });
    return this.request(endpoint, {}, token);
  }

  async confirmBooking(bookingId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.booking.confirmBooking, { booking_id: bookingId });
    return this.request(endpoint, {
      method: 'PUT',
    }, token);
  }

  async cancelBooking(bookingId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.booking.cancelBooking, { booking_id: bookingId });
    return this.request(endpoint, {
      method: 'PUT',
    }, token);
  }

  async completeBooking(bookingId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.booking.completeBooking, { booking_id: bookingId });
    return this.request(endpoint, {
      method: 'PUT',
    }, token);
  }



  // =============================
  // Calendar APIs
  // =============================

  async getCalendarEvents(params: {
    start_date: string;
    end_date: string;
    view?: string;
  }, token: string) {
    let endpoint = API_ENDPOINTS.calendar.getEvents;
    const query = new URLSearchParams();
    query.append('start_date', params.start_date);
    query.append('end_date', params.end_date);
    if (params.view) query.append('view', params.view);
    endpoint += `?${query.toString()}`;
    return this.request(endpoint, {}, token);
  }

  async getCalendarStats(token: string) {
    return this.request(API_ENDPOINTS.calendar.getStats, {}, token);
  }

  // =============================
  // TalentLMS APIs
  // =============================

  /**
   * Create a TalentLMS user via API (form-data, Basic Auth)
   * @param userData { first_name, last_name, email, login, password }
   * @param basicAuth Basic Auth string (e.g. 'Basic ...')
   */
  async signupTalentLmsUser(userData: {
    first_name: string;
    last_name: string;
    email: string;
    login: string;
    password: string;
  }, basicAuth: string) {
    const formData = new FormData();
    formData.append('first_name', userData.first_name);
    formData.append('last_name', userData.last_name);
    formData.append('email', userData.email);
    formData.append('login', userData.login);
    formData.append('password', userData.password);

    const endpoint = 'https://eduquencher.talentlms.com/api/v1/usersignup';

    return fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': basicAuth
      },
      body: formData
    }).then(async (res) => {
      if (!res.ok) throw new Error(`TalentLMS signup failed: ${res.status}`);
      return await res.json();
    });
  }

  // =============================
  // Session APIs
  // =============================
  async createGroupSession(
    sessionData: any, // Accept any shape for payload
    token: string
  ) {
    const endpoint = API_ENDPOINTS.sessions.createGroupSession;
    return this.request(
      endpoint,
      {
        method: "POST",
        body: JSON.stringify(sessionData),
      },
      token
    );
  }

  async getGroupSessions(
    params: {
      session_type?: string;
      subject?: string;
      difficulty_level?: string;
      page?: number;
      limit?: number;
    },
    token: string
  ) {
    const query = new URLSearchParams();

    if (params.session_type) query.append("session_type", params.session_type);
    if (params.subject) query.append("subject", params.subject);
    if (params.difficulty_level)
      query.append("difficulty_level", params.difficulty_level);
    if (params.page !== undefined) query.append("page", String(params.page));
    if (params.limit !== undefined) query.append("limit", String(params.limit));

    const endpoint = `${
      API_ENDPOINTS.sessions.groupSessions
    }?${query.toString()}`;
    return this.request(endpoint, {}, token);
  }

 async calculateGroupSessionCost(
  groupSessionId: string,
  participants: number,
  useCredits: boolean,
  creditsToUse: number,
  discountCode: string | null,
  token: string
  ) {
    const endpoint = API_ENDPOINTS.sessions.groupSessionCost;
    
    const body = {
      session_id: groupSessionId,
      participants,
      use_credits: useCredits,
      credits_to_use: creditsToUse,
      discount_code: discountCode
    };

    return this.request(
      endpoint,
      {
        method: "POST",
        body: JSON.stringify(body),
      },
      token
    );
  }

  async createGroupSessionPaymentIntent(
    groupSessionId: string,
    useCredits: boolean,
    creditsToUse: number,
    token: string
  ) {
    const endpoint = API_ENDPOINTS.sessions.groupSessionPaymentIntent;

    const body = {
      session_id: groupSessionId,
      use_credits: useCredits,
      credits_to_use: creditsToUse
    };

    return this.request(
      endpoint,
      {
        method: "POST",
        body: JSON.stringify(body),
      },
      token
    );
  }

  async confirmGroupSessionPayment(
    stripePaymentIntentId: string,
    groupSessionId: string,
    participantNotes: string,
    specialRequests: string,
    useCredits: boolean,
    creditsToUse: number,
    token: string
  ) {
    const endpoint = API_ENDPOINTS.sessions.groupSessionConfirmPayment;

    const body = {
      stripe_payment_intent_id: stripePaymentIntentId,
      session_id: groupSessionId,
      participant_notes: participantNotes,
      special_requests: specialRequests,
      use_credits: useCredits,
      credits_to_use: creditsToUse
    };

    return this.request(
      endpoint,
      {
        method: "POST",
        body: JSON.stringify(body),
      },
      token
    );
  }


  // =============================
  // one on one Session Booking APIs
  // =============================

  async calculateLearnerBookingCost(
    params: {
      availabilitySlotId: string;
      tutorProfileId: string;
      startTime: string;
      endTime: string;
      subject: string;
      notes?: string;
      selectedDuration: number;
      useCredits: boolean;
      creditsToUse: number;
      discountCode?: string;
    },
    token: string
  ) {
    const endpoint = API_ENDPOINTS.sessions.oneononeSessionCost;
    const body = {
      availability_slot_id: params.availabilitySlotId,
      tutor_profile_id: params.tutorProfileId,
      start_time: params.startTime,
      end_time: params.endTime,
      subject: params.subject,
      notes: params.notes,
      selected_duration: params.selectedDuration,
      use_credits: params.useCredits,
      credits_to_use: params.creditsToUse,
      discount_code: params.discountCode,
    };
    return this.request(
      endpoint,
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
      token
    );
  }


async createOneOnOneSessionPaymentIntent(
  params: {
    availabilitySlotId: string;
    tutorProfileId: string;
    startTime: string;
    endTime: string;
    subject: string;
    notes?: string;
    amount: number;
    selectedDuration: number;
  },
  token: string
) {
  const body = {
    availability_slot_id: params.availabilitySlotId,
    tutor_profile_id: params.tutorProfileId,
    start_time: params.startTime,
    end_time: params.endTime,
    subject: params.subject,
    notes: params.notes,
    amount: params.amount,
    selected_duration: params.selectedDuration,
  };
  return this.request(
    API_ENDPOINTS.sessions.oneononeSessionPaymentIntent,
    {
      method: 'POST',
      body: JSON.stringify(body),
    },
    token
  );
}

async bookOneOnOneSession(
  params: {
    stripePaymentIntentId: string;
    availabilitySlotId: string;
    paymentMethodId: string;
    sessionTopic: string;
    selectedDuration: number;
  },
  token: string
) {
  const body = {
    stripe_payment_intent_id: params.stripePaymentIntentId,
    availability_slot_id: params.availabilitySlotId,
    payment_method_id: params.paymentMethodId,
    session_topic: params.sessionTopic,
    selected_duration: params.selectedDuration,
  };
  return this.request(
    API_ENDPOINTS.sessions.oneononeConfirmBooking,
    {
      method: 'POST',
      body: JSON.stringify(body),
    },
    token
  );
}

  // =============================
  // Tutor APIs
  // =============================
  async getTutorDetails(
    token: string
  ) {
    return this.request(API_ENDPOINTS.tutor.details, {}, token);
  }

  async getTutorFilterOptions(
    token: string
  ) {
    return this.request(API_ENDPOINTS.tutor.filterOptions, {}, token);
  }

  async getTutorProfileById(id: string, token: string) {
    const url = API_ENDPOINTS.tutor.getProfileById.replace(":id", id);
    return this.request(url, {}, token);
  }

  async getTutorReviewsById(id: string, token: string) {
    const url = API_ENDPOINTS.tutor.getReviewsById.replace(":id", id);
    return this.request(url, {}, token);
  }

  // =============================
  // Professional Services APIs
  // =============================
  async getProfessionalServices(token: string) {
    return this.request(API_ENDPOINTS.professional.services, {}, token);
  }

  async getMyProfessionalServices(token: string) {
    return this.request(API_ENDPOINTS.professional.myServices, {}, token);
  }

  async createServicePayment(serviceData: {
    service_type: string;
    amount: number;
    currency?: string;
  }, token: string) {
    return this.request(API_ENDPOINTS.professional.servicePayment, {
      method: 'POST',
      body: JSON.stringify(serviceData),
    }, token);
  }

  // =============================
  // Yoodli AI Payment APIs
  // =============================
  async calculateYoodliCost(paymentData: {
    subscription_type: string;
    payment_method: string;
  }, token: string) {
    return this.request(API_ENDPOINTS.professional.yoodliCalculateCost, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }, token);
  }

  async createYoodliPaymentIntent(paymentData: {
    subscription_type: string;
    payment_method: string;
  }, token: string) {
    return this.request(API_ENDPOINTS.professional.yoodliCreatePaymentIntent, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }, token);
  }

  async confirmYoodliPayment(paymentData: {
    stripe_payment_intent_id: string;
  }, token: string) {
    return this.request(API_ENDPOINTS.professional.yoodliConfirmPayment, {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }, token);
  }


    async getTutorSessions(
    params: {
      tutor_id?: string;
      session_type?: string;
      page?: number;
      limit?: number;
    },
    token: string
  ) {
    const query = new URLSearchParams();

    if (params.tutor_id) query.append("tutor_id", params.tutor_id);
    if (params.session_type) query.append("session_type", params.session_type);
    if (params.page !== undefined) query.append("page", String(params.page));
    if (params.limit !== undefined) query.append("limit", String(params.limit));

    const endpoint = `${
      API_ENDPOINTS.tutor.getSessions
    }?${query.toString()}`;
    return this.request(endpoint, {}, token);
  }



  // =============================
  // AWS S3 APIs
  // =============================
  async generatePresignedUrl(body: {
    fileName: string;
    fileType: string;
    uploadType: string;
    isPublic: boolean;
    generateThumbnail: boolean;
    metadata?: Record<string, any>;
  }, token: string) {
    return this.request(API_ENDPOINTS.s3.generatePresignedUrl, {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);
  }

  async confirmUpload(body: { fileKey: string; fileSize: number }, token: string) {
    return this.request(API_ENDPOINTS.s3.confirmUpload, {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);
  }

async processUpload(formData: FormData, token: string) {
  // Debug: log FormData contents
  Array.from(formData.entries()).forEach(([key, value]) => {
    if (value instanceof File) {
      console.log(key, `File: ${value.name}, size: ${value.size}`);
    } else {
      console.log(key, value);
    }
  });

  // Get configuration from environment variables
  const baseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000';
  const tenantId = process.env.REACT_APP_TENANT_ID || 'default';
  const isProduction = process.env.NODE_ENV === 'production';
  const apiKey = process.env.REACT_APP_API_KEY;
  
  // Build headers with proper authentication
  const headers: Record<string, string> = {
    'Authorization': `Bearer ${token}`,
    'x-tenant-id': tenantId
    // DO NOT set Content-Type for FormData!
  };
  
  // Add API key in production
  if (isProduction && apiKey) {
    headers['X-API-Key'] = apiKey;
  }
  
  // Direct API call, bypassing config/request abstraction
  const response = await fetch(`${baseUrl}/api/upload/process-upload`, {
    method: 'POST',
    headers,
    body: formData,
  });

  // Debug: log response status and body
  console.log('Upload response status:', response.status);
  const result = await response.json().catch(() => ({}));
  console.log('Upload response body:', result);

  if (!response.ok) {
    throw new Error(result?.message || `HTTP error! status: ${response.status}`);
  }

  return result;
}

  async listMyFiles(params: {
    limit?: number;
    offset?: number;
    uploadType?: string;
    status?: string;
  }, token: string) {
    let endpoint = API_ENDPOINTS.s3.myFiles;
    if (params) {
      const query = new URLSearchParams();
      if (params.limit !== undefined) query.append('limit', String(params.limit));
      if (params.offset !== undefined) query.append('offset', String(params.offset));
      if (params.uploadType) query.append('uploadType', params.uploadType);
      if (params.status) query.append('status', params.status);
      endpoint += `?${query.toString()}`;
    }
    return this.request(endpoint, {}, token);
  }

  async generateDownloadUrl(body: { fileKey: string; expiresIn: number }, token: string) {
    return this.request(API_ENDPOINTS.s3.downloadUrl, {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);
  }

    async uploadFilesWithType(formData: FormData, uploadType: string, token: string) {
    const endpoint = API_ENDPOINTS.s3.fileupload(uploadType);
    return this.request(endpoint, {
      method: 'POST',
      body: formData,
    }, token);
  }




  async deleteFile(fileKey: string, token: string) {
    const endpoint = API_ENDPOINTS.s3.deleteFile.replace(':fileKey', fileKey);
    return this.request(endpoint, {
      method: 'DELETE',
    }, token);
  }


  // =============================
  // Referral APIs
  // =============================
  async getReferralInfo(token: string) {
    return this.request(API_ENDPOINTS.referrals.info, {}, token);
  }

  async applyReferralCode(referralCode: string, token: string) {
    return this.request(
      API_ENDPOINTS.referrals.apply,
      {
        method: 'POST',
        body: JSON.stringify({ referral_code: referralCode }),
      },
      token
    );
  }

  async generateReferralUrl(urlType: string, baseUrl: string, token: string) {
    return this.request(
      API_ENDPOINTS.referrals.generateUrl,
      {
        method: 'POST',
        body: JSON.stringify({ url_type: urlType, base_url: baseUrl }),
      },
      token
    );
  }

  async getReferralCreditsHistory(limit: number, offset: number, token: string) {
    const endpoint = `${API_ENDPOINTS.referrals.creditsHistory}?limit=${limit}&offset=${offset}`;
    return this.request(endpoint, {}, token);
  }

  async getReferralExpiringCredits(daysAhead: number, token: string) {
    const endpoint = `${API_ENDPOINTS.referrals.creditsExpiring}?days_ahead=${daysAhead}`;
    return this.request(endpoint, {}, token);
  }

  async spendReferralCredits(amount: number, purpose: string, sourceId: string, description: string, token: string) {
    return this.request(
      API_ENDPOINTS.referrals.creditsSpend,
      {
        method: 'POST',
        body: JSON.stringify({ amount, purpose, source_id: sourceId, description }),
      },
      token
    );
  }

  async getReferralLeaderboard(limit: number, token: string) {
    const endpoint = `${API_ENDPOINTS.referrals.leaderboard}?limit=${limit}`;
    return this.request(endpoint, {}, token);
  }

  async trackReferralClick(referralCode: string, token: string) {
    return this.request(
      API_ENDPOINTS.referrals.trackClick,
      {
        method: 'POST',
        body: JSON.stringify({ referral_code: referralCode }),
      },
      token
    );
  }

  async checkReferralCode(referralCode: string, token: string) {
    const endpoint = API_ENDPOINTS.referrals.checkCode.replace(':referral_code', referralCode);
    return this.request(endpoint, {}, token);
  }




  // session reviews
  async createSessionReview(body: any, token: string) {
    return this.request(API_ENDPOINTS.reviews.createReview, {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);
  }

  async gettutorReviews(tutorId: string, token: string) {
    const endpoint = API_ENDPOINTS.reviews.gettutorReviews.replace(':tutor_id', tutorId);
    return this.request(endpoint, {}, token);
  }

  async getPaymentHistory(token: string, page = 1, limit = 20) {
    return this.request(
      API_ENDPOINTS.payment.history + `?page=${page}&limit=${limit}`,
      {},
      token
    );
  }

  // explore academics
  async getAcademicResources(p0?: string) {
    return this.request(API_ENDPOINTS.academics.academics);
  } 


  async getAvailableTutors(){
    return this.request(API_ENDPOINTS.browsetutoravailability.getAvailableTutors, {
      method: 'GET',
    });
  }  

}

export const apiService = new ApiService();
export default apiService;
