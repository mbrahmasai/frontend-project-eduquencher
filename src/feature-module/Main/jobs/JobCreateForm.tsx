import React, { useState, useEffect } from 'react';
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const initialState: JobFormState = {
  title: '',
  category_id: '',
  subcategory_id: '',
  short_description: '',
  full_description: '',
  location_type: 'online',
  budget_type: 'hourly',
  budget_min: '',
  budget_max: '',
  currency: 'USD',
  subject: '',
  session_type: 'one_to_one',
  schedule_flexibility: 'fixed',
  duration_type: 'short_term',
  contact_method: 'platform',
  // save_as_draft is optional, so only add if needed
};

type JobFormState = {
  title: string;
  category_id: string;
  subcategory_id: string;
  short_description: string;
  full_description: string;
  location_type: string;
  budget_type: string;
  budget_min?: string;
  budget_max: string;
  currency?: string;
  subject: string;
  session_type: string;
  schedule_flexibility: string;
  duration_type: string;
  contact_method: string;
  save_as_draft?: boolean; // Ensure this property is optional
};

type Subcategory = {
  id: string;
  name: string;
};

type Category = {
  id: string;
  name: string;
  subcategories: Subcategory[];
};

const JobCreateForm = () => {
  const { idToken } = useAuth();
  const [form, setForm] = useState(initialState);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();


  useEffect(() => {
    apiService.getJobCategories()
      .then(res => {
        console.log('Job categories response:', res);
        setCategories(res.data || []);
      })
      .catch(err => {
        console.error('Job categories error:', err);
      });
  }, []);

  useEffect(() => {
    if (form.category_id) {
      const cat = categories.find(c => c.id === form.category_id);
      setSubcategories(cat?.subcategories || []);
    } else {
      setSubcategories([]);
    }
  }, [form.category_id, categories]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    const { name, value } = target;
    const isCheckbox = target instanceof HTMLInputElement && target.type === 'checkbox';
    setForm(f => ({ ...f, [name]: isCheckbox ? (target as HTMLInputElement).checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (form.title.trim().length < 10) {
      setError('Title must be at least 10 characters long.');
      return;
    }
    if (form.short_description.trim().length < 20) {
      setError('Short description must be at least 20 characters long.');
      return;
    }
    if (form.full_description.trim().length < 50) {
      setError('Full description must be at least 50 characters long.');
      return;
    }
    setLoading(true);
    try {
      const payload = { ...form };
      if (!payload.save_as_draft) delete payload.save_as_draft;
      delete payload.budget_min;
      delete payload.currency;
      console.log('Submitting job posting with payload:', payload);
      const res = await apiService.createJobPosting(payload, idToken || '');
      console.log('Create job posting response:', res);
      setSuccess('Job posting created successfully!');
      setForm(initialState);
    } catch (err: any) {
      console.error('Create job posting error:', err);
      setError(err.message || 'Failed to create job posting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="col-auto">
        <button
          className="btn bg-primary rounded-pill"
          style={{ minWidth: 100 }}
          onClick={() => navigate(-1)}
        >
          <i className="isax isax-arrow-left-2 me-1" />
          Back
        </button>
      </div>
      <form onSubmit={handleSubmit} className="card p-4" style={{ maxWidth: 600, margin: '2rem auto' }}>
        <h3>Create Job Posting</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <div className="mb-3">
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Category</label>
          <select name="category_id" value={form.category_id} onChange={handleChange} className="form-control" required>
            <option value="">Select Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label>Subcategory</label>
          <select name="subcategory_id" value={form.subcategory_id} onChange={handleChange} className="form-control">
            <option value="">Select Subcategory</option>
            {subcategories.map(sc => <option key={sc.id} value={sc.id}>{sc.name}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label>Short Description</label>
          <input name="short_description" value={form.short_description} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Full Description</label>
          <textarea name="full_description" value={form.full_description} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Location Type</label>
          <select name="location_type" value={form.location_type} onChange={handleChange} className="form-control">
            <option value="online">Online</option>
            <option value="in_person">In Person</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Budget Type</label>
          <select name="budget_type" value={form.budget_type} onChange={handleChange} className="form-control">
            <option value="hourly">Hourly</option>
            <option value="fixed">Fixed</option>
          </select>
        </div>
        {/* <div className="mb-3">
        <label>Budget Min</label>
        <input name="budget_min" type="number" value={form.budget_min} onChange={handleChange} className="form-control" />
      </div> */}
        <div className="mb-3">
          <label>Budget Max</label>
          <input name="budget_max" type="number" value={form.budget_max} onChange={handleChange} className="form-control" required />
        </div>
        {/* <div className="mb-3">
        <label>Currency</label>
        <input name="currency" value={form.currency} onChange={handleChange} className="form-control" />
      </div> */}
        <div className="mb-3">
          <label>Subject</label>
          <input name="subject" value={form.subject} onChange={handleChange} className="form-control" required />
        </div>
        <div className="mb-3">
          <label>Session Type</label>
          <select name="session_type" value={form.session_type} onChange={handleChange} className="form-control">
            <option value="one_to_one">One-to-One</option>
            <option value="group">Group</option>
            <option value="workshop">Workshop</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Schedule Flexibility</label>
          <select name="schedule_flexibility" value={form.schedule_flexibility} onChange={handleChange} className="form-control">
            <option value="fixed">Fixed</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Duration Type</label>
          <select name="duration_type" value={form.duration_type} onChange={handleChange} className="form-control">
            <option value="short_term">Short Term</option>
            <option value="long_term">Long Term</option>
            <option value="ongoing">Ongoing</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Contact Method</label>
          <select name="contact_method" value={form.contact_method} onChange={handleChange} className="form-control">
            <option value="platform">Platform</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
          </select>
        </div>
        <div className="form-check mb-3">
          <input type="checkbox" className="form-check-input" name="save_as_draft" checked={form.save_as_draft} onChange={handleChange} />
          <label className="form-check-label">Save as Draft</label>
        </div>
        <button type="submit" className="btn bg-primary" disabled={loading}>{loading ? 'Submitting...' : 'Create Job'}</button>
      </form>
    </div>
  );
};

export default JobCreateForm;
