import React, { useState } from 'react';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

const initialState = {
  title: '',
  specialization: [],
  experience_years: '',
  education: [],
  certifications: [],
  hourly_rate: '',
  bio: '',
  teachingPhilosophy: '',
  languages: [],
  timezone: '',
};

function CreateTutorProfile() {
  const [form, setForm] = useState(initialState);
  const [chipInput, setChipInput] = useState({ specialization: '', education: '', certifications: '', languages: '' });
  const { idToken } = useAuth();
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleChipAdd = (field) => {
    if (chipInput[field].trim()) {
      setForm((prev) => ({ ...prev, [field]: [...prev[field], chipInput[field].trim()] }));
      setChipInput((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleChipDelete = (field, idx) => {
    setForm((prev) => ({ ...prev, [field]: prev[field].filter((_, i) => i !== idx) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = {
        ...form,
        experience_years: parseInt(form.experience_years, 10) || 0,
        hourly_rate: parseFloat(form.hourly_rate) || 0,
      };
      console.log('Submitting form data:', formData);
      await apiService.createTutorProfile(formData, idToken);
      setShowSuccessModal(true);
    } catch (err) {
      console.error('Profile creation error:', err);
      alert('Failed to create profile: ' + (err.response?.data?.message || err.message));
    }
  };

  const labelStyle = { fontWeight: 600, marginBottom: 16, fontSize: 17  };

  const chipStyle = {
    display: 'inline-block',
    background: '#392C7D',
    color: '#fff',
    borderRadius: 16,
    padding: '4px 12px',
    margin: '0 8px 8px 0',
    fontSize: 15,
    cursor: 'pointer',
  };

  return (
    <>
      <div style={{ justifyContent: 'flex-start', alignItems: 'flex-start' }}>
        {/* Back Button */}
         <button
            className="btn btn-primary rounded-pill mb-4"
            style={{ minWidth: 100 }}
            onClick={() => navigate(-1)}
          >
            <i className="isax isax-arrow-left-2 me-1" />
            Back
          </button>

        <div style={{ background: '#fff', borderRadius: 10, padding: 40, border: '1px solid var(--gray-100)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <h3 className='text-center mb-4 text-primary fw-bold' style={{ letterSpacing: 0.5 }}>Create Tutor Profile</h3>

          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <div className="row g-4">
              <div className="col-12 col-md-6 d-flex flex-column">
                <label style={labelStyle}>Title <span style={{color:'red'}}>*</span>
                  <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Math Tutor" className='form-control' required />
                </label>
                <label style={labelStyle}>Specialization
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="specialization"
                      value={chipInput.specialization}
                      onChange={e => setChipInput(prev => ({ ...prev, specialization: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('specialization')) : null)}
                      placeholder="Add specialization and press Enter"
                      className='form-control'
                      style={{ marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('specialization')} className='btn btn-primary '>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.specialization.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('specialization', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
                <label style={labelStyle}>Years of Experience <span style={{color:'red'}}>*</span>
                  <input name="experience_years" type="number" min={0} value={form.experience_years} onChange={handleChange} placeholder="e.g. 5" className='form-control' required />
                </label>
                <label style={labelStyle}>Education
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="education"
                      value={chipInput.education}
                      onChange={e => setChipInput(prev => ({ ...prev, education: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('education')) : null)}
                      placeholder="Add education and press Enter"
                      className='form-control'
                      style={{ marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('education')} className='btn btn-primary '>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.education.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('education', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
                <label style={labelStyle}>Certifications
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="certifications"
                      value={chipInput.certifications}
                      onChange={e => setChipInput(prev => ({ ...prev, certifications: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('certifications')) : null)}
                      placeholder="Add certification and press Enter"
                      className='form-control'
                      style={{ marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('certifications')} className='btn btn-primary '>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.certifications.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('certifications', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
              </div>
              <div className="col-12 col-md-6 d-flex flex-column">
                <label style={labelStyle}>Hourly Rate ($) <span style={{color:'red'}}>*</span>
                  <input name="hourly_rate" type="number" min={0} step="0.01" value={form.hourly_rate} onChange={handleChange} placeholder="e.g. 50.00" className='form-control' required />
                </label>
                <label style={labelStyle}>Bio <span style={{color:'red'}}>*</span>
                  <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Short bio..." rows={2} className='form-control' style={{ minHeight: 60, resize: 'vertical' }} required />
                </label>
                <label style={labelStyle}>Teaching Philosophy <span style={{color:'red'}}>*</span>
                  <textarea name="teachingPhilosophy" value={form.teachingPhilosophy} onChange={handleChange} placeholder="Describe your teaching philosophy..." className='form-control' style={{ minHeight: 60, resize: 'vertical' }} required />
                </label>
                <label style={labelStyle}>Languages
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="languages"
                      value={chipInput.languages}
                      onChange={e => setChipInput(prev => ({ ...prev, languages: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('languages')) : null)}
                      placeholder="Add language and press Enter"
                      className='form-control'
                      style={{ marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('languages')} className='btn btn-primary '>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.languages.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('languages', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
                <label style={labelStyle}>Timezone <span style={{color:'red'}}>*</span>
                  <input name="timezone" value={form.timezone} onChange={handleChange} placeholder="e.g. America/New_York" className='form-control' required />
                </label>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
              <button
                type="submit"
                className='btn btn-primary'
              >
                Create Profile
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Profile Created Successfully!</h5>
                <button type="button" className="btn-close" onClick={() => setShowSuccessModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Your tutor profile has been created.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-primary" onClick={() => { setShowSuccessModal(false); navigate(all_routes.getallmytutorprofiles); }}>
                  Go to Profiles
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


export default CreateTutorProfile;