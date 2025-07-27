// API Service - Example implementation
import { getApiConfig, API_ENDPOINTS, buildEndpoint } from '../../config/api/api.config';
import { useAuth } from '../../context/AuthContext';

class ApiService {


  private config: any;
  private baseUrl: string = '';

  async initialize() {
    this.config = await getApiConfig();
    this.baseUrl = this.config.baseUrl;
  }

    // const {user, apiUser, accessToken} = useAuth();

  async request<T = any>(endpoint: string, options: RequestInit = {}, token?: string): Promise<T> {
    if (!this.config) {
      await this.initialize();
    }

    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
      ...this.config.headers,
    };
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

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

      console.log(`API Request:,${response}`);

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Authentication methods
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

  // Course methods
  async getCourses() {
    return this.request(API_ENDPOINTS.courses.list);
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

  // User methods
  async getProfile(token: string) {
    return this.request(API_ENDPOINTS.users.profile, {}, token);
  }

  async updateProfile(profileData: any, token: string) {
    return this.request(API_ENDPOINTS.users.updateProfile, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }, token);
  }


  // blog
  async getBlogs(token: string) {
    return this.request(API_ENDPOINTS.blogs.list, {}, token);
  }
  async getBlogDetails(blogId: string, token: string) {
    const endpoint = buildEndpoint(API_ENDPOINTS.blogs.detail, { id: blogId });
    return this.request(endpoint, {}, token);
  }
}

export const apiService = new ApiService();
export default apiService;
