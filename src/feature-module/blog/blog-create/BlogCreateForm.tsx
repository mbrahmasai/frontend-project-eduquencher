import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';
import { all_routes } from '../../router/all_routes';
import { useNavigate } from 'react-router-dom';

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
  const { idToken, activeRole } = useAuth();
  const [blogData, setBlogData] = useState(initialBlogData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const navigate = useNavigate();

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

  // Update publish_type based on activeRole
  useEffect(() => {
    if (activeRole) {
      const role = activeRole.toLowerCase();
      if (role === 'tutor' || role === 'professional') {
        setBlogData(prev => ({
          ...prev,
          publish_type: role
        }));
      }
    }
  }, [activeRole]);

  // Fetch blog categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      if (!idToken) return;
      
      setCategoriesLoading(true);
      try {
        const response = await apiService.getBlogCategories(idToken);
        console.log('Categories response:', response);
        
        // Assuming response structure is { data: categories } or { categories }
        const categoriesData = response.data || response.categories || response || [];
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        setCategories([]);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, [idToken]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await apiService.createBlog(blogData, idToken || '');
      setSuccess('Blog created successfully!');
      setBlogData(initialBlogData);
      setShowSuccessModal(true);
    } catch (err) {
      setError('Failed to create blog.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="mb-4 d-flex align-items-center">
        <button
          className="btn bg-primary rounded-pill"
          style={{ minWidth: 100 }}
          onClick={() => navigate(-1)}
        >
          <i className="isax isax-arrow-left-2 me-1" />
          Back
        </button>
      </div>
      <div className="row justify-content-center">
        <div className="col-lg-12">
          <div className="card" style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="card-body p-5">
              <h2 className="text-center mb-4 text-primary fw-bold">Create Blog</h2>
              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label>Title<span className='text-danger'>*</span></label>
                    <input name="title" value={blogData.title} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="col-md-6">
                    <label>Slug<span className='text-danger'>*</span></label>
                    <input name="slug" value={blogData.slug} onChange={handleChange} className="form-control" required />
                  </div>

                  <div className="col-md-6">
                    <label>Category<span className='text-danger'>*</span></label>
                    <select 
                      name="category_id" 
                      value={blogData.category_id} 
                      onChange={handleChange} 
                      className="form-control" 
                      required
                      disabled={categoriesLoading}
                    >
                      <option value="">
                        {categoriesLoading ? 'Loading categories...' : 'Select a category'}
                      </option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name || category.title || `Category ${category.id}`}
                        </option>
                      ))}
                    </select>
                    {categoriesLoading && (
                      <small className="form-text text-muted">
                        <i className="fas fa-spinner fa-spin me-1"></i>
                        Loading categories...
                      </small>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label>Tag IDs (comma separated)</label>
                    <input name="tag_ids" value={blogData.tag_ids.join(',')} onChange={handleTagIdsChange} className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label>Publish Type</label>
                    <input 
                      name="publish_type" 
                      value={blogData.publish_type} 
                      onChange={handleChange} 
                      className="form-control" 
                      readOnly
                      style={{backgroundColor: '#f8f9fa'}}
                      title={`Automatically set based on your role: ${activeRole}`}
                    />
                  </div>
                  <div className="col-md-6">
                    <label>Status</label>
                    <select name="status" value={blogData.status} onChange={handleChange} className="form-control">
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label>Cover Image URL</label>
                    <input name="cover_image_url" value={blogData.cover_image_url} onChange={handleChange} className="form-control" />
                  </div>
                  <div className="col-md-6">
                    <label>Published At</label>
                    <input name="published_at" type="datetime-local" value={blogData.published_at} onChange={handleChange} className="form-control" />
                  </div>

                  <div className="col-md-6 d-flex align-items-center mt-2">
                    <input name="is_featured" type="checkbox" checked={blogData.is_featured} onChange={handleChange} className="form-check-input me-2" />
                    <label className="form-check-label">Featured</label>
                  </div>
                  <div className="col-md-6 d-flex align-items-center mt-2">
                    <input name="is_public" type="checkbox" checked={blogData.is_public} onChange={handleChange} className="form-check-input me-2" />
                    <label className="form-check-label">Public</label>
                  </div>

                  <div className="col-12">
                    <label>Summary<span className='text-danger'>*</span></label>
                    <textarea name="summary" value={blogData.summary} onChange={handleChange} className="form-control" required rows={2} />
                  </div>
                  <div className="col-12">
                    <label>Content<span className='text-danger'>*</span></label>
                    <textarea name="content" value={blogData.content} onChange={handleChange} className="form-control" required rows={4} />
                  </div>
                  <div className="col-12">
                    <label>SEO Description</label>
                    <textarea name="seo_description" value={blogData.seo_description} onChange={handleChange} className="form-control" rows={2} />
                  </div>

                  <div className="col-md-6">
                    <label>SEO Title</label>
                    <input name="seo_title" value={blogData.seo_title} onChange={handleChange} className="form-control" />
                  </div>
                  <div className="col-md-6">
                    <label>SEO Keywords</label>
                    <input name="seo_keywords" value={blogData.seo_keywords} onChange={handleChange} className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label>Meta Author</label>
                    <input name="meta_tags.author" value={blogData.meta_tags.author} onChange={handleChange} className="form-control" />
                  </div>
                  <div className="col-md-6">
                    <label>Meta Difficulty</label>
                    <input name="meta_tags.difficulty" value={blogData.meta_tags.difficulty} onChange={handleChange} className="form-control" />
                  </div>
{/* 
                  <div className="col-md-6">
                    <label>Rich Content Read Time</label>
                    <input name="rich_content.readTime" value={blogData.rich_content.readTime} onChange={handleChange} className="form-control" />
                  </div>
                  <div className="col-md-6">
                    <label>Rich Content Code Examples</label>
                    <input name="rich_content.codeExamples" type="number" value={blogData.rich_content.codeExamples} onChange={handleChange} className="form-control" />
                  </div> */}

                  <div className="col-12 d-grid mt-4">
                    <button type="submit" className="btn bg-primary btn-lg" disabled={loading}>
                      {loading ? 'Creating...' : 'Create Blog'}
                    </button>
                  </div>
                  {error && <div className="rounded px-3 py-2 mt-3 bg-warning text-dark">{error}</div>}
                  {success && <div className="rounded px-3 py-2 mt-3 bg-success text-white">{success}</div>}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {showSuccessModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Blog Created Successfully!</h5>
                <button type="button" className="btn-close" onClick={() => setShowSuccessModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Your blog post has been created.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn bg-primary" onClick={() => { setShowSuccessModal(false); navigate(all_routes.blogLeftSidebar); }}>
                  Go to Blog Posts
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogCreateForm;
