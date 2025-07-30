import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';

const initialBlogData: {
  title: string;
  slug: string;
  summary: string;
  content: string;
  category_id: string;
  is_featured: boolean;
  is_public: boolean;
  published_at: string;
  cover_image_url: string;
  status: string;
  publish_type: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  meta_tags: { author: string; difficulty: string };
  rich_content: { readTime: string; codeExamples: number };
  tag_ids: string[];
} = {
  title: '',
  slug: '',
  summary: '',
  content: '',
  category_id: '',
  is_featured: false,
  is_public: true,
  published_at: '',
  cover_image_url: '',
  status: 'draft',
  publish_type: 'tutor',
  seo_title: '',
  seo_description: '',
  seo_keywords: '',
  meta_tags: { author: '', difficulty: '' },
  rich_content: { readTime: '', codeExamples: 0 },
  tag_ids: [],
};

const BlogCreateForm = () => {
  const { idToken } = useAuth();
  const [blogData, setBlogData] = useState(initialBlogData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (name.startsWith('meta_tags.')) {
      setBlogData((prev) => ({
        ...prev,
        meta_tags: { ...prev.meta_tags, [name.split('.')[1]]: value },
      }));
    } else if (name.startsWith('rich_content.')) {
      setBlogData((prev) => ({
        ...prev,
        rich_content: { ...prev.rich_content, [name.split('.')[1]]: type === 'number' ? Number(value) : value },
      }));
    } else if (name === 'is_featured' || name === 'is_public') {
      if (type === 'checkbox' && 'checked' in e.target) {
        setBlogData((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
      }
    } else if (type === 'number') {
      setBlogData((prev) => ({ ...prev, [name]: Number(value) }));
    } else {
      setBlogData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleTagIdsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBlogData((prev) => ({ ...prev, tag_ids: e.target.value ? e.target.value.split(',').map((id) => id.trim()) : [] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await apiService.createBlog(blogData, idToken || '');
      setSuccess('Blog created successfully!');
      setBlogData(initialBlogData);
    } catch (err) {
      setError('Failed to create blog.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2>Create Blog</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
          <input name="title" value={blogData.title} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Slug</label>
          <input name="slug" value={blogData.slug} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Summary</label>
          <textarea name="summary" value={blogData.summary} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Content</label>
          <textarea name="content" value={blogData.content} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Category ID</label>
          <input name="category_id" value={blogData.category_id} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Tag IDs (comma separated)</label>
          <input name="tag_ids" value={blogData.tag_ids.join(',')} onChange={handleTagIdsChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Cover Image URL</label>
          <input name="cover_image_url" value={blogData.cover_image_url} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Published At</label>
          <input name="published_at" type="datetime-local" value={blogData.published_at} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Status</label>
          <select name="status" value={blogData.status} onChange={handleChange} className="form-control">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Publish Type</label>
          <input name="publish_type" value={blogData.publish_type} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>SEO Title</label>
          <input name="seo_title" value={blogData.seo_title} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>SEO Description</label>
          <textarea name="seo_description" value={blogData.seo_description} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>SEO Keywords</label>
          <input name="seo_keywords" value={blogData.seo_keywords} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Meta Author</label>
          <input name="meta_tags.author" value={blogData.meta_tags.author} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Meta Difficulty</label>
          <input name="meta_tags.difficulty" value={blogData.meta_tags.difficulty} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Rich Content Read Time</label>
          <input name="rich_content.readTime" value={blogData.rich_content.readTime} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label>Rich Content Code Examples</label>
          <input name="rich_content.codeExamples" type="number" value={blogData.rich_content.codeExamples} onChange={handleChange} className="form-control" />
        </div>
        <div className="form-check mb-3">
          <input name="is_featured" type="checkbox" checked={blogData.is_featured} onChange={handleChange} className="form-check-input" />
          <label className="form-check-label">Featured</label>
        </div>
        <div className="form-check mb-3">
          <input name="is_public" type="checkbox" checked={blogData.is_public} onChange={handleChange} className="form-check-input" />
          <label className="form-check-label">Public</label>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>Create Blog</button>
        {error && <div className="text-danger mt-2">{error}</div>}
        {success && <div className="text-success mt-2">{success}</div>}
      </form>
    </div>
  );
};

export default BlogCreateForm;
