import { http, HttpResponse } from 'msw';
import { 
  mockBlogs, 
  mockBlogCategories, 
  mockBlogTags, 
  getBlogById, 
  getBlogsByCategory, 
  getFeaturedBlogs, 
  getPopularBlogs, 
  getBlogsByAuthor, 
  searchBlogs 
} from '../data/blogs.data';
import { Blog, BlogListResponse, BlogDetailResponse, CreateBlogRequest, UpdateBlogRequest } from '../../types/blog.types';
import { delay } from '../data/common/delay.utils';

export const blogHandlers = [
  // Get all blogs with pagination and filtering
  http.get('*/api/v1/blogs', async ({ request }) => {
    await delay(800);
    
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const perPage = parseInt(url.searchParams.get('per_page') || '10');
    const categoryId = url.searchParams.get('category_id');
    const status = url.searchParams.get('status');
    const isFeatured = url.searchParams.get('is_featured');
    const isPopular = url.searchParams.get('is_popular');
    const authorId = url.searchParams.get('author_id');
    const sortBy = url.searchParams.get('sort_by') || 'created_at';
    const sortOrder = url.searchParams.get('sort_order') || 'desc';

    let filteredBlogs = [...mockBlogs];

    // Apply filters
    if (categoryId) {
      filteredBlogs = filteredBlogs.filter(blog => blog.category_id === categoryId);
    }
    
    if (status) {
      filteredBlogs = filteredBlogs.filter(blog => blog.status === status);
    }
    
    if (isFeatured === 'true') {
      filteredBlogs = filteredBlogs.filter(blog => blog.is_featured);
    }
    
    if (isPopular === 'true') {
      filteredBlogs = filteredBlogs.filter(blog => blog.is_popular);
    }
    
    if (authorId) {
      filteredBlogs = filteredBlogs.filter(blog => blog.tutor_id === authorId);
    }

    // Apply sorting
    filteredBlogs.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Blog];
      let bValue: any = b[sortBy as keyof Blog];
      
      if (sortBy === 'created_at' || sortBy === 'updated_at') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }
      
      if (sortOrder === 'desc') {
        return bValue - aValue;
      }
      return aValue - bValue;
    });

    // Apply pagination
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedBlogs = filteredBlogs.slice(startIndex, endIndex);

    const response: BlogListResponse = {
      data: paginatedBlogs,
      pagination: {
        current_page: page,
        per_page: perPage,
        total: filteredBlogs.length,
        last_page: Math.ceil(filteredBlogs.length / perPage)
      },
      meta: {
        total_featured: mockBlogs.filter(blog => blog.is_featured).length,
        total_popular: mockBlogs.filter(blog => blog.is_popular).length,
        categories: mockBlogCategories
      }
    };

    return HttpResponse.json(response);
  }),

  // Get blog by ID
  http.get('*/api/v1/blogs/:id', async ({ params }) => {
    await delay(600);
    
    const { id } = params;
    const blog = getBlogById(id as string);
    
    if (!blog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    // Get related blogs (same category, exclude current)
    const relatedBlogs = getBlogsByCategory(blog.category_id)
      .filter(b => b.id !== blog.id)
      .slice(0, 3);

    const response: BlogDetailResponse = {
      data: blog,
      related_blogs: relatedBlogs,
      author: {
        id: blog.tutor_id,
        name: 'John Doe',
        avatar_url: '/assets/img/avatar/instructor-01.jpg',
        bio: 'Experienced educator and technology enthusiast with 10+ years of teaching experience.',
        total_blogs: getBlogsByAuthor(blog.tutor_id).length
      }
    };

    return HttpResponse.json(response);
  }),

  // Create new blog
  http.post('*/api/v1/blogs', async ({ request }) => {
    await delay(1000);
    
    const body = await request.json() as CreateBlogRequest;
    
    const newBlog: Blog = {
      id: `blog-${Date.now()}`,
      tutor_id: 'current-user-id', // This would come from auth context
      title: body.title,
      slug: body.slug || body.title.toLowerCase().replace(/\s+/g, '-'),
      summary: body.summary,
      content: body.content,
      category_id: body.category_id,
      is_featured: body.is_featured || false,
      is_public: body.is_public !== false,
      published_at: body.status === 'published' ? new Date().toISOString() : null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      cover_image_url: body.cover_image_url || null,
      read_minutes: Math.ceil(body.content.length / 1000), // Rough estimate
      status: body.status || 'draft',
      publish_type: body.publish_type || 'website',
      is_popular: false,
      view_count: 0,
      like_count: 0,
      share_count: 0,
      save_count: 0,
      seo_title: body.seo_title || null,
      seo_description: body.seo_description || null,
      seo_keywords: body.seo_keywords || null,
      meta_tags: body.meta_tags || {},
      rich_content: body.rich_content || {},
      category_name: mockBlogCategories.find(c => c.id === body.category_id)?.name || 'Uncategorized',
      user_liked: false,
      user_saved: false,
      tags: [],
      tag_slugs: []
    };

    return HttpResponse.json({
      data: newBlog,
      message: 'Blog created successfully'
    }, { status: 201 });
  }),

  // Update blog
  http.put('*/api/v1/blogs/:id', async ({ params, request }) => {
    await delay(800);
    
    const { id } = params;
    const body = await request.json() as UpdateBlogRequest;
    const existingBlog = getBlogById(id as string);
    
    if (!existingBlog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    const updatedBlog: Blog = {
      ...existingBlog,
      ...body,
      id: existingBlog.id,
      updated_at: new Date().toISOString(),
      published_at: body.status === 'published' && !existingBlog.published_at 
        ? new Date().toISOString() 
        : existingBlog.published_at
    };

    return HttpResponse.json({
      data: updatedBlog,
      message: 'Blog updated successfully'
    });
  }),

  // Delete blog
  http.delete('*/api/v1/blogs/:id', async ({ params }) => {
    await delay(500);
    
    const { id } = params;
    const blog = getBlogById(id as string);
    
    if (!blog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      message: 'Blog deleted successfully'
    });
  }),

  // Get blog categories
  http.get('*/api/v1/blogs/categories', async () => {
    await delay(400);
    
    return HttpResponse.json({
      data: mockBlogCategories
    });
  }),

  // Get featured blogs
  http.get('*/api/v1/blogs/featured', async ({ request }) => {
    await delay(600);
    
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '5');
    
    const featuredBlogs = getFeaturedBlogs().slice(0, limit);
    
    return HttpResponse.json({
      data: featuredBlogs
    });
  }),

  // Get popular blogs
  http.get('*/api/v1/blogs/popular', async ({ request }) => {
    await delay(600);
    
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '5');
    
    const popularBlogs = getPopularBlogs().slice(0, limit);
    
    return HttpResponse.json({
      data: popularBlogs
    });
  }),

  // Get blogs by author
  http.get('*/api/v1/blogs/author/:authorId', async ({ params, request }) => {
    await delay(700);
    
    const { authorId } = params;
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const perPage = parseInt(url.searchParams.get('per_page') || '10');
    
    const authorBlogs = getBlogsByAuthor(authorId as string);
    
    // Apply pagination
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedBlogs = authorBlogs.slice(startIndex, endIndex);

    const response: BlogListResponse = {
      data: paginatedBlogs,
      pagination: {
        current_page: page,
        per_page: perPage,
        total: authorBlogs.length,
        last_page: Math.ceil(authorBlogs.length / perPage)
      }
    };

    return HttpResponse.json(response);
  }),

  // Like a blog
  http.post('*/api/v1/blogs/:id/like', async ({ params }) => {
    await delay(300);
    
    const { id } = params;
    const blog = getBlogById(id as string);
    
    if (!blog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      data: {
        liked: true,
        like_count: blog.like_count + 1
      },
      message: 'Blog liked successfully'
    });
  }),

  // Unlike a blog
  http.delete('*/api/v1/blogs/:id/unlike', async ({ params }) => {
    await delay(300);
    
    const { id } = params;
    const blog = getBlogById(id as string);
    
    if (!blog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      data: {
        liked: false,
        like_count: Math.max(0, blog.like_count - 1)
      },
      message: 'Blog unliked successfully'
    });
  }),

  // Save a blog
  http.post('*/api/v1/blogs/:id/save', async ({ params }) => {
    await delay(300);
    
    const { id } = params;
    const blog = getBlogById(id as string);
    
    if (!blog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      data: {
        saved: true,
        save_count: blog.save_count + 1
      },
      message: 'Blog saved successfully'
    });
  }),

  // Unsave a blog
  http.delete('*/api/v1/blogs/:id/unsave', async ({ params }) => {
    await delay(300);
    
    const { id } = params;
    const blog = getBlogById(id as string);
    
    if (!blog) {
      return HttpResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      data: {
        saved: false,
        save_count: Math.max(0, blog.save_count - 1)
      },
      message: 'Blog unsaved successfully'
    });
  }),

  // Search blogs
  http.get('*/api/v1/blogs/search', async ({ request }) => {
    await delay(800);
    
    const url = new URL(request.url);
    const query = url.searchParams.get('query') || '';
    const page = parseInt(url.searchParams.get('page') || '1');
    const perPage = parseInt(url.searchParams.get('per_page') || '10');
    
    let searchResults = searchBlogs(query);
    
    // Apply additional filters if provided
    const categoryId = url.searchParams.get('category_id');
    const tags = url.searchParams.get('tags')?.split(',');
    
    if (categoryId) {
      searchResults = searchResults.filter(blog => blog.category_id === categoryId);
    }
    
    if (tags && tags.length > 0) {
      searchResults = searchResults.filter(blog => 
        tags.some(tag => blog.tag_slugs.includes(tag))
      );
    }

    // Apply pagination
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedResults = searchResults.slice(startIndex, endIndex);

    const response: BlogListResponse = {
      data: paginatedResults,
      pagination: {
        current_page: page,
        per_page: perPage,
        total: searchResults.length,
        last_page: Math.ceil(searchResults.length / perPage)
      }
    };

    return HttpResponse.json(response);
  }),

  // Get all blog tags
  http.get('*/api/v1/blogs/tags', async () => {
    await delay(400);
    
    return HttpResponse.json({
      data: mockBlogTags
    });
  })
];

export default blogHandlers;
