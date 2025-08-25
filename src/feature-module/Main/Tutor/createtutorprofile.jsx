import React, { useState } from 'react';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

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
      alert('Profile Created!');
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
    <div style={{ width: '100vw', minHeight: '100vh', background: '#fafdff', padding: '40px 0', display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start' }}>


      <div style={{ width: '100%', maxWidth: 900, marginLeft: 60, background: '#fff', borderRadius: 18, boxShadow: '0 6px 32px rgba(52,152,219,0.10)', padding: 40, border: '1.5px solid #e3eaf7', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          // position: 'absolute',
          top: 32,
          left: 32,
          background: '#fff',
          border: '1.5px solid #1976d2',
          color: '#1976d2',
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
        <h2 style={{ textAlign: 'center', marginBottom: 32, color: '#1976d2', fontWeight: 700, fontSize: 32 }}>Create Tutor Profile</h2>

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
                  <button type="button" onClick={() => handleChipAdd('specialization')} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#1976d2', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Add</button>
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
                  <button type="button" onClick={() => handleChipAdd('education')} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#1976d2', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Add</button>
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
                  <button type="button" onClick={() => handleChipAdd('certifications')} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#1976d2', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Add</button>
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
                  <button type="button" onClick={() => handleChipAdd('languages')} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#1976d2', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Add</button>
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
              style={{
                padding: '10px 15px',
                background: 'linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)',
                color: '#fff',
                fontWeight: 400,
                fontSize: 24,
                border: 'none',
                borderRadius: 10,
                cursor: 'pointer',
                boxShadow: '0 4px 16px #e3eaf7',
                transition: 'background 0.2s',
              }}
            >
              Create Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTutorProfile;
