import React, { useState } from 'react';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

const initialState = {
  title: '',
  specialization: [],
  experienceYears: '',
  education: [],
  certifications: [],
  hourlyRate: '',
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
      await apiService.createTutorProfile(form, idToken);
      setShowSuccessModal(true);
    } catch (err) {
      alert('Failed to create profile.');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 8,
    border: '1.5px solid #b3d0f7',
    marginTop: 8,
    fontSize: 17,
    background: '#fafdff',
    marginBottom: 18,
  };
  const labelStyle = { fontWeight: 600, marginBottom: 2, fontSize: 17 };
  const chipStyle = {
    display: 'inline-block',
    background: '#1976d2',
    color: '#fff',
    borderRadius: 16,
    padding: '4px 12px',
    margin: '0 8px 8px 0',
    fontSize: 15,
    cursor: 'pointer',
  };

  return (
    <>
      <div style={{ width: '100vw', minHeight: '100vh', background: '#fafdff', padding: '40px 0', display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start' }}>
        <div style={{ width: '100%', maxWidth: 900, marginLeft: 60, background: '#fff', borderRadius: 18, boxShadow: '0 6px 32px rgba(52,152,219,0.10)', padding: 40, border: '1.5px solid #e3eaf7', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            style={{
              top: 32,
              left: 32,
              background: '#fff',
              border: '1.5px solid #1976d2',
              color: 'secondary',
              borderRadius: 8,
              padding: '8px 18px',
              fontWeight: 600,
              fontSize: 18,
              cursor: 'pointer',
              boxShadow: '0 2px 8px #e3eaf7',
              zIndex: 10,
              marginBottom: 32,
            }}
          >
            ← Back
          </button>
          <h2 className='text-center mb-4 text-primary fw-bold' style={{ letterSpacing: 0.5 }}>Create Tutor Profile</h2>
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, width: '100%' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={labelStyle}>Title
                  <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Math Tutor" style={inputStyle} required />
                </label>
                <label style={labelStyle}>Specialization
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="specialization"
                      value={chipInput.specialization}
                      onChange={e => setChipInput(prev => ({ ...prev, specialization: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('specialization')) : null)}
                      placeholder="Add specialization and press Enter"
                      style={{ ...inputStyle, marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('specialization')} className='btn btn-primary bg-secondary'>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.specialization.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('specialization', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
                <label style={labelStyle}>Years of Experience
                  <input name="experienceYears" type="number" min={0} value={form.experienceYears} onChange={handleChange} placeholder="e.g. 5" style={inputStyle} required />
                </label>
                <label style={labelStyle}>Education
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="education"
                      value={chipInput.education}
                      onChange={e => setChipInput(prev => ({ ...prev, education: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('education')) : null)}
                      placeholder="Add education and press Enter"
                      style={{ ...inputStyle, marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('education')} className='btn btn-primary bg-secondary'>Add</button>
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
                      style={{ ...inputStyle, marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('certifications')} className='btn btn-primary bg-secondary'>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.certifications.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('certifications', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={labelStyle}>Hourly Rate ($)
                  <input name="hourlyRate" type="number" min={0} value={form.hourlyRate} onChange={handleChange} placeholder="e.g. 50" style={inputStyle} required />
                </label>
                <label style={labelStyle}>Bio
                  <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Short bio..." style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} required />
                </label>
                <label style={labelStyle}>Teaching Philosophy
                  <textarea name="teachingPhilosophy" value={form.teachingPhilosophy} onChange={handleChange} placeholder="Describe your teaching philosophy..." style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }} required />
                </label>
                <label style={labelStyle}>Languages
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <input
                      name="languages"
                      value={chipInput.languages}
                      onChange={e => setChipInput(prev => ({ ...prev, languages: e.target.value }))}
                      onKeyDown={e => (e.key === 'Enter' ? (e.preventDefault(), handleChipAdd('languages')) : null)}
                      placeholder="Add language and press Enter"
                      style={{ ...inputStyle, marginBottom: 0, flex: 1 }}
                    />
                    <button type="button" onClick={() => handleChipAdd('languages')} className='btn btn-primary bg-secondary'>Add</button>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    {form.languages.map((item, idx) => (
                      <span key={idx} style={chipStyle} onClick={() => handleChipDelete('languages', idx)}>{item} ×</span>
                    ))}
                  </div>
                </label>
                <label style={labelStyle}>Timezone
                  <input name="timezone" value={form.timezone} onChange={handleChange} placeholder="e.g. America/New_York" style={inputStyle} required />
                </label>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
              <button
                type="submit"
                className='btn btn-primary bg-secondary'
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