import { Blog, BlogCategory, BlogTag } from '../../types/blog.types';

export const mockBlogCategories: BlogCategory[] = [
  {
    id: '2c01d2f9-42cb-4693-882a-f19f3f4c0407',
    name: 'Web Technologies',
    slug: 'web-technologies',
    description: 'Latest trends and tutorials in web development'
  },
  {
    id: '81e66aaf-2c8e-4fdf-9c6e-df8ad000c9a9',
    name: 'Mathematics',
    slug: 'mathematics',
    description: 'Mathematical concepts and problem solving'
  },
  {
    id: '3d42f8e1-6789-4abc-def0-123456789abc',
    name: 'Programming',
    slug: 'programming',
    description: 'Programming languages and software development'
  },
  {
    id: '4e53g9f2-789a-5bcd-ef01-234567890bcd',
    name: 'Data Science',
    slug: 'data-science',
    description: 'Data analysis, machine learning, and AI'
  },
  {
    id: '5f64h0g3-890b-6cde-f012-345678901cde',
    name: 'Design',
    slug: 'design',
    description: 'UI/UX design and creative development'
  }
];

export const mockBlogTags: BlogTag[] = [
  { id: 'tag-1', name: 'React', slug: 'react' },
  { id: 'tag-2', name: 'JavaScript', slug: 'javascript' },
  { id: 'tag-3', name: 'TypeScript', slug: 'typescript' },
  { id: 'tag-4', name: 'Node.js', slug: 'nodejs' },
  { id: 'tag-5', name: 'AI', slug: 'ai' },
  { id: 'tag-6', name: 'Machine Learning', slug: 'machine-learning' },
  { id: 'tag-7', name: 'Calculus', slug: 'calculus' },
  { id: 'tag-8', name: 'AP Exam', slug: 'ap-exam' },
  { id: 'tag-9', name: 'Tutorial', slug: 'tutorial' },
  { id: 'tag-10', name: 'Beginner', slug: 'beginner' },
  { id: 'tag-11', name: 'Advanced', slug: 'advanced' },
  { id: 'tag-12', name: 'Python', slug: 'python' },
  { id: 'tag-13', name: 'CSS', slug: 'css' },
  { id: 'tag-14', name: 'HTML', slug: 'html' },
  { id: 'tag-15', name: 'UI/UX', slug: 'ui-ux' }
];

export const mockBlogs: Blog[] = [
  {
    id: '2432d5b0-5f0a-4d72-bbf5-3adde62d1430',
    tutor_id: 'cfc7b891-2074-4b21-944d-030b3f2a3155',
    title: 'Learn About AI',
    slug: 'AI Gen',
    summary: 'A step-by-step guide for Professionals to learn about AI',
    content: '<h2>Introduction</h2><p>This guide covers the fundamentals of Artificial Intelligence and how professionals can get started with AI technologies.</p><h3>What is AI?</h3><p>Artificial Intelligence (AI) refers to the simulation of human intelligence in machines...</p>',
    category_id: '2c01d2f9-42cb-4693-882a-f19f3f4c0407',
    is_featured: false,
    is_public: true,
    published_at: null,
    created_at: '2025-07-11T09:06:19.387Z',
    updated_at: '2025-07-18T07:00:40.278Z',
    cover_image_url: '/assets/img/blog/ai-cover-1.jpg',
    read_minutes: 8,
    status: 'draft',
    publish_type: 'website',
    is_popular: false,
    view_count: 245,
    like_count: 12,
    share_count: 5,
    save_count: 8,
    seo_title: 'Learn About AI - Complete Guide for Professionals',
    seo_description: 'Comprehensive guide to learning AI for professionals. Start your AI journey today.',
    seo_keywords: 'AI, Artificial Intelligence, Machine Learning, Professional Development',
    meta_tags: {
      'og:title': 'Learn About AI',
      'og:description': 'A step-by-step guide for Professionals to learn about AI',
      'twitter:card': 'summary_large_image'
    },
    rich_content: {
      blocks: [],
      version: '2.0',
      time: 1642583040000
    },
    category_name: 'Web Technologies',
    user_liked: false,
    user_saved: false,
    tags: [
      { id: 'tag-5', name: 'AI', slug: 'ai' },
      { id: 'tag-6', name: 'Machine Learning', slug: 'machine-learning' },
      { id: 'tag-9', name: 'Tutorial', slug: 'tutorial' }
    ],
    tag_slugs: ['ai', 'machine-learning', 'tutorial']
  },
  {
    id: '4bf2515d-4458-4063-8e8f-fe859fc71f17',
    tutor_id: 'cfc7b891-2074-4b21-944d-030b3f2a3155',
    title: 'Learn About AI',
    slug: 'AI',
    summary: 'A step-by-step guide for Professionals to learn about AI',
    content: '<h2>Introduction</h2><p>This comprehensive guide will walk you through the essential concepts of AI...</p>',
    category_id: '2c01d2f9-42cb-4693-882a-f19f3f4c0407',
    is_featured: false,
    is_public: true,
    published_at: '2025-07-15T10:00:00.000Z',
    created_at: '2025-07-10T03:12:12.036Z',
    updated_at: '2025-07-18T07:00:40.278Z',
    cover_image_url: '/assets/img/blog/ai-cover-2.jpg',
    read_minutes: 12,
    status: 'published',
    publish_type: 'website',
    is_popular: true,
    view_count: 1250,
    like_count: 78,
    share_count: 35,
    save_count: 92,
    seo_title: 'AI for Professionals - Complete Learning Guide',
    seo_description: 'Master AI concepts with this comprehensive professional guide.',
    seo_keywords: 'AI, Professional, Learning, Technology',
    meta_tags: {
      'og:title': 'Learn About AI',
      'og:description': 'A step-by-step guide for Professionals to learn about AI',
      'twitter:card': 'summary_large_image'
    },
    rich_content: {
      blocks: [],
      version: '2.0',
      time: 1642583040000
    },
    category_name: 'Web Technologies',
    user_liked: true,
    user_saved: true,
    tags: [
      { id: 'tag-5', name: 'AI', slug: 'ai' },
      { id: 'tag-6', name: 'Machine Learning', slug: 'machine-learning' },
      { id: 'tag-9', name: 'Tutorial', slug: 'tutorial' }
    ],
    tag_slugs: ['ai', 'machine-learning', 'tutorial']
  },
  {
    id: '0649e7ec-30cc-40a9-bc87-b5b9632ae0bc',
    tutor_id: 'cfc7b891-2074-4b21-944d-030b3f2a3155',
    title: 'How to Master Calculus for AP Exams',
    slug: 'master-calculus-ap-exams',
    summary: 'A step-by-step guide for high school students preparing for AP Calculus.',
    content: '<h2>Introduction</h2><p>This guide covers essential calculus concepts for AP exam success...</p><h3>Differentiation Basics</h3><p>Understanding derivatives is fundamental to calculus success...</p>',
    category_id: '81e66aaf-2c8e-4fdf-9c6e-df8ad000c9a9',
    is_featured: true,
    is_public: true,
    published_at: '2025-07-12T14:30:00.000Z',
    created_at: '2025-07-09T07:11:28.918Z',
    updated_at: '2025-07-18T07:00:40.278Z',
    cover_image_url: '/assets/img/blog/calculus-cover.jpg',
    read_minutes: 15,
    status: 'published',
    publish_type: 'website',
    is_popular: true,
    view_count: 2150,
    like_count: 156,
    share_count: 89,
    save_count: 203,
    seo_title: 'Master Calculus for AP Exams - Complete Study Guide',
    seo_description: 'Comprehensive AP Calculus preparation guide with practice problems and tips.',
    seo_keywords: 'AP Calculus, Math, Exam Preparation, High School',
    meta_tags: {
      'og:title': 'How to Master Calculus for AP Exams',
      'og:description': 'A step-by-step guide for high school students preparing for AP Calculus',
      'twitter:card': 'summary_large_image'
    },
    rich_content: {
      blocks: [],
      version: '2.0',
      time: 1642583040000
    },
    category_name: 'Mathematics',
    user_liked: false,
    user_saved: false,
    tags: [
      { id: 'tag-7', name: 'Calculus', slug: 'calculus' },
      { id: 'tag-8', name: 'AP Exam', slug: 'ap-exam' },
      { id: 'tag-9', name: 'Tutorial', slug: 'tutorial' }
    ],
    tag_slugs: ['calculus', 'ap-exam', 'tutorial']
  },
  {
    id: '7c85a2b1-4d56-4789-abc0-123456789def',
    tutor_id: 'abc123def-4567-8901-2345-678901234567',
    title: 'React 19 New Features and Updates',
    slug: 'react-19-new-features',
    summary: 'Explore the latest features in React 19 including Server Components, Actions, and improved performance.',
    content: '<h2>React 19 Overview</h2><p>React 19 brings exciting new features that revolutionize how we build React applications...</p>',
    category_id: '3d42f8e1-6789-4abc-def0-123456789abc',
    is_featured: true,
    is_public: true,
    published_at: '2025-07-20T09:15:00.000Z',
    created_at: '2025-07-19T15:30:45.123Z',
    updated_at: '2025-07-20T10:45:20.456Z',
    cover_image_url: '/assets/img/blog/react-19-cover.jpg',
    read_minutes: 10,
    status: 'published',
    publish_type: 'website',
    is_popular: true,
    view_count: 3420,
    like_count: 287,
    share_count: 145,
    save_count: 398,
    seo_title: 'React 19 New Features - Complete Developer Guide',
    seo_description: 'Learn about React 19 new features including Server Components and Actions.',
    seo_keywords: 'React 19, JavaScript, Frontend, Web Development',
    meta_tags: {
      'og:title': 'React 19 New Features and Updates',
      'og:description': 'Explore the latest features in React 19',
      'twitter:card': 'summary_large_image'
    },
    rich_content: {
      blocks: [],
      version: '2.0',
      time: 1642583040000
    },
    category_name: 'Programming',
    user_liked: true,
    user_saved: false,
    tags: [
      { id: 'tag-1', name: 'React', slug: 'react' },
      { id: 'tag-2', name: 'JavaScript', slug: 'javascript' },
      { id: 'tag-11', name: 'Advanced', slug: 'advanced' }
    ],
    tag_slugs: ['react', 'javascript', 'advanced']
  },
  {
    id: '8d96b3c2-5e67-5890-bcd1-234567890efg',
    tutor_id: 'def456ghi-7890-1234-5678-901234567890',
    title: 'Data Science with Python: Complete Beginner Guide',
    slug: 'data-science-python-beginner',
    summary: 'Learn data science fundamentals using Python, pandas, and machine learning libraries.',
    content: '<h2>Getting Started with Data Science</h2><p>Data science is an interdisciplinary field that uses Python extensively...</p>',
    category_id: '4e53g9f2-789a-5bcd-ef01-234567890bcd',
    is_featured: false,
    is_public: true,
    published_at: '2025-07-18T11:20:00.000Z',
    created_at: '2025-07-17T08:45:30.789Z',
    updated_at: '2025-07-18T12:15:45.012Z',
    cover_image_url: '/assets/img/blog/data-science-cover.jpg',
    read_minutes: 18,
    status: 'published',
    publish_type: 'both',
    is_popular: false,
    view_count: 892,
    like_count: 67,
    share_count: 23,
    save_count: 134,
    seo_title: 'Data Science with Python - Beginner to Pro Guide',
    seo_description: 'Master data science using Python with this comprehensive beginner guide.',
    seo_keywords: 'Data Science, Python, Machine Learning, Analytics',
    meta_tags: {
      'og:title': 'Data Science with Python: Complete Beginner Guide',
      'og:description': 'Learn data science fundamentals using Python',
      'twitter:card': 'summary_large_image'
    },
    rich_content: {
      blocks: [],
      version: '2.0',
      time: 1642583040000
    },
    category_name: 'Data Science',
    user_liked: false,
    user_saved: true,
    tags: [
      { id: 'tag-12', name: 'Python', slug: 'python' },
      { id: 'tag-6', name: 'Machine Learning', slug: 'machine-learning' },
      { id: 'tag-10', name: 'Beginner', slug: 'beginner' }
    ],
    tag_slugs: ['python', 'machine-learning', 'beginner']
  },
  {
    id: '9e07c4d3-6f78-6901-cde2-345678901fgh',
    tutor_id: 'ghi789jkl-0123-4567-8901-234567890123',
    title: 'Modern UI/UX Design Principles',
    slug: 'modern-ui-ux-design-principles',
    summary: 'Essential design principles for creating beautiful and functional user interfaces in 2025.',
    content: '<h2>Design in 2025</h2><p>Modern UI/UX design focuses on accessibility, performance, and user experience...</p>',
    category_id: '5f64h0g3-890b-6cde-f012-345678901cde',
    is_featured: true,
    is_public: true,
    published_at: '2025-07-16T16:45:00.000Z',
    created_at: '2025-07-15T13:20:15.345Z',
    updated_at: '2025-07-16T17:30:20.678Z',
    cover_image_url: '/assets/img/blog/ui-ux-cover.jpg',
    read_minutes: 12,
    status: 'published',
    publish_type: 'website',
    is_popular: true,
    view_count: 1876,
    like_count: 123,
    share_count: 56,
    save_count: 198,
    seo_title: 'Modern UI/UX Design Principles for 2025',
    seo_description: 'Learn essential UI/UX design principles for creating stunning user experiences.',
    seo_keywords: 'UI/UX, Design, User Experience, Interface Design',
    meta_tags: {
      'og:title': 'Modern UI/UX Design Principles',
      'og:description': 'Essential design principles for creating beautiful user interfaces',
      'twitter:card': 'summary_large_image'
    },
    rich_content: {
      blocks: [],
      version: '2.0',
      time: 1642583040000
    },
    category_name: 'Design',
    user_liked: false,
    user_saved: false,
    tags: [
      { id: 'tag-15', name: 'UI/UX', slug: 'ui-ux' },
      { id: 'tag-13', name: 'CSS', slug: 'css' },
      { id: 'tag-14', name: 'HTML', slug: 'html' }
    ],
    tag_slugs: ['ui-ux', 'css', 'html']
  }
];

// Helper functions for mock data
export const getBlogById = (id: string): Blog | undefined => {
  return mockBlogs.find(blog => blog.id === id);
};

export const getBlogsByCategory = (categoryId: string): Blog[] => {
  return mockBlogs.filter(blog => blog.category_id === categoryId);
};

export const getFeaturedBlogs = (): Blog[] => {
  return mockBlogs.filter(blog => blog.is_featured && blog.status === 'published');
};

export const getPopularBlogs = (): Blog[] => {
  return mockBlogs.filter(blog => blog.is_popular && blog.status === 'published');
};

export const getBlogsByAuthor = (authorId: string): Blog[] => {
  return mockBlogs.filter(blog => blog.tutor_id === authorId);
};

export const searchBlogs = (query: string): Blog[] => {
  const searchTerm = query.toLowerCase();
  return mockBlogs.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm) ||
    blog.summary.toLowerCase().includes(searchTerm) ||
    blog.content.toLowerCase().includes(searchTerm) ||
    blog.tag_slugs.some(tag => tag.includes(searchTerm))
  );
};
