export interface BlogTag {
  id: string;
  name: string;
  slug: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface BlogMetaTags {
  [key: string]: string;
}

export interface BlogRichContent {
  blocks?: any[];
  version?: string;
  time?: number;
}

export interface Blog {
  id: string;
  tutor_id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category_id: string;
  is_featured: boolean;
  is_public: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  cover_image_url: string | null;
  read_minutes: number;
  status: 'draft' | 'published' | 'archived';
  publish_type: 'website' | 'newsletter' | 'both';
  is_popular: boolean;
  view_count: number;
  like_count: number;
  share_count: number;
  save_count: number;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  meta_tags: BlogMetaTags;
  rich_content: BlogRichContent;
  category_name: string;
  user_liked: boolean;
  user_saved: boolean;
  tags: BlogTag[];
  tag_slugs: string[];
}

export interface BlogListResponse {
  data: Blog[];
  pagination?: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
  meta?: {
    total_featured: number;
    total_popular: number;
    categories: BlogCategory[];
  };
}

export interface BlogDetailResponse {
  data: Blog;
  related_blogs?: Blog[];
  author?: {
    id: string;
    name: string;
    avatar_url: string | null;
    bio: string | null;
    total_blogs: number;
  };
}

export interface CreateBlogRequest {
  title: string;
  slug?: string;
  summary: string;
  content: string;
  category_id: string;
  is_featured?: boolean;
  is_public?: boolean;
  cover_image_url?: string;
  status?: 'draft' | 'published';
  publish_type?: 'website' | 'newsletter' | 'both';
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  meta_tags?: BlogMetaTags;
  rich_content?: BlogRichContent;
  tag_ids?: string[];
}

export interface UpdateBlogRequest extends Partial<CreateBlogRequest> {
  id: string;
}

export interface BlogSearchRequest {
  query?: string;
  category_id?: string;
  tags?: string[];
  status?: string;
  is_featured?: boolean;
  is_popular?: boolean;
  author_id?: string;
  page?: number;
  per_page?: number;
  sort_by?: 'created_at' | 'updated_at' | 'view_count' | 'like_count' | 'title';
  sort_order?: 'asc' | 'desc';
}

export interface BlogStats {
  total_blogs: number;
  total_published: number;
  total_drafts: number;
  total_views: number;
  total_likes: number;
  total_shares: number;
  popular_categories: Array<{
    category_id: string;
    category_name: string;
    blog_count: number;
  }>;
  trending_tags: Array<{
    tag_id: string;
    tag_name: string;
    usage_count: number;
  }>;
}
