import { apiService } from './api.service';
import { API_ENDPOINTS, buildEndpoint } from '../../config/api/api.config';
import { 
  Blog, 
  BlogListResponse, 
  BlogDetailResponse, 
  CreateBlogRequest, 
  BlogSearchRequest,
  BlogCategory,
  BlogTag 
} from '../../types/blog.types';

export class BlogService {
  
  /**
   * Get all blogs with optional filtering and pagination
   */
  async getBlogs(params?: {
    page?: number;
    per_page?: number;
    category_id?: string;
    status?: string;
    is_featured?: boolean;
    is_popular?: boolean;
    author_id?: string;
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
  }): Promise<BlogListResponse> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
    }
    
    const url = queryParams.toString() 
      ? `${API_ENDPOINTS.blogs.list}?${queryParams.toString()}`
      : API_ENDPOINTS.blogs.list;
      
    return apiService.request<BlogListResponse>(url);
  }

  /**
   * Get blog by ID
   */
  async getBlog(id: string): Promise<BlogDetailResponse> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.detail, { id });
    return apiService.request<BlogDetailResponse>(url);
  }

  /**
   * Create a new blog
   */
  async createBlog(blogData: CreateBlogRequest): Promise<{ data: Blog; message: string }> {
    return apiService.request<{ data: Blog; message: string }>(
      API_ENDPOINTS.blogs.create,
      {
        method: 'POST',
        body: JSON.stringify(blogData)
      }
    );
  }

  /**
   * Update an existing blog
   */
  async updateBlog(id: string, blogData: Partial<CreateBlogRequest>): Promise<{ data: Blog; message: string }> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.update, { id });
    return apiService.request<{ data: Blog; message: string }>(
      url,
      {
        method: 'PUT',
        body: JSON.stringify(blogData)
      }
    );
  }

  /**
   * Delete a blog
   */
  async deleteBlog(id: string): Promise<{ message: string }> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.delete, { id });
    return apiService.request<{ message: string }>(url, {
      method: 'DELETE'
    });
  }

  /**
   * Get blog categories
   */
  async getCategories(): Promise<{ data: BlogCategory[] }> {
    return apiService.request<{ data: BlogCategory[] }>(API_ENDPOINTS.blogs.categories);
  }

  /**
   * Get featured blogs
   */
  async getFeaturedBlogs(limit?: number): Promise<{ data: Blog[] }> {
    const url = limit 
      ? `${API_ENDPOINTS.blogs.featured}?limit=${limit}`
      : API_ENDPOINTS.blogs.featured;
    return apiService.request<{ data: Blog[] }>(url);
  }

  /**
   * Get popular blogs
   */
  async getPopularBlogs(limit?: number): Promise<{ data: Blog[] }> {
    const url = limit 
      ? `${API_ENDPOINTS.blogs.popular}?limit=${limit}`
      : API_ENDPOINTS.blogs.popular;
    return apiService.request<{ data: Blog[] }>(url);
  }

  /**
   * Get blogs by author
   */
  async getBlogsByAuthor(authorId: string, params?: {
    page?: number;
    per_page?: number;
  }): Promise<BlogListResponse> {
    let url = buildEndpoint(API_ENDPOINTS.blogs.byAuthor, { authorId });
    
    if (params) {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      
      if (queryParams.toString()) {
        url += `?${queryParams.toString()}`;
      }
    }
    
    return apiService.request<BlogListResponse>(url);
  }

  /**
   * Like a blog
   */
  async likeBlog(id: string): Promise<{ data: { liked: boolean; like_count: number }; message: string }> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.like, { id });
    return apiService.request<{ data: { liked: boolean; like_count: number }; message: string }>(
      url,
      { method: 'POST' }
    );
  }

  /**
   * Unlike a blog
   */
  async unlikeBlog(id: string): Promise<{ data: { liked: boolean; like_count: number }; message: string }> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.unlike, { id });
    return apiService.request<{ data: { liked: boolean; like_count: number }; message: string }>(
      url,
      { method: 'DELETE' }
    );
  }

  /**
   * Save a blog
   */
  async saveBlog(id: string): Promise<{ data: { saved: boolean; save_count: number }; message: string }> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.save, { id });
    return apiService.request<{ data: { saved: boolean; save_count: number }; message: string }>(
      url,
      { method: 'POST' }
    );
  }

  /**
   * Unsave a blog
   */
  async unsaveBlog(id: string): Promise<{ data: { saved: boolean; save_count: number }; message: string }> {
    const url = buildEndpoint(API_ENDPOINTS.blogs.unsave, { id });
    return apiService.request<{ data: { saved: boolean; save_count: number }; message: string }>(
      url,
      { method: 'DELETE' }
    );
  }

  /**
   * Search blogs
   */
  async searchBlogs(searchParams: BlogSearchRequest): Promise<BlogListResponse> {
    const queryParams = new URLSearchParams();
    
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          queryParams.append(key, value.join(','));
        } else {
          queryParams.append(key, String(value));
        }
      }
    });
    
    const url = `${API_ENDPOINTS.blogs.search}?${queryParams.toString()}`;
    return apiService.request<BlogListResponse>(url);
  }

  /**
   * Get all blog tags
   */
  async getTags(): Promise<{ data: BlogTag[] }> {
    return apiService.request<{ data: BlogTag[] }>(API_ENDPOINTS.blogs.tags);
  }
}

// Create and export blog service instance
export const blogService = new BlogService();
