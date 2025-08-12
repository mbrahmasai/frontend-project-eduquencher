import React, { useState } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SubjectIcon from '@mui/icons-material/Subject';
import SchoolIcon from '@mui/icons-material/School';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';

export default function CreateTutorAvailability() {
  const [form, setForm] = useState({
    start_time: '',
    end_time: '',
    subject: '',
    class_level: '',
    price_override: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const { idToken } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    try {
      await apiService.createTutorAvailability(form, idToken);
      setSubmitted(true);
    } catch (err) {
      alert('Failed to submit availability.');
    }
  };

  return (
    <div style={{ maxWidth: 800, minWidth: 400, margin: '48px auto', background: 'linear-gradient(120deg, #fafdff 80%, #e3f0ff 100%)', borderRadius: 22, boxShadow: '0 8px 32px rgba(52,152,219,0.10)', padding: 56 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24, color: '#1976d2', fontWeight: 700, letterSpacing: 0.5 }}>Create Tutor Availability</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontWeight: 600, marginBottom: 4 }}>
            <span role="img" aria-label="start"><AccessTimeIcon /></span> Start Time
            <input
              type="datetime-local"
              name="start_time"
              value={form.start_time}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: 18, borderRadius: 8, border: '1.5px solid #b3d0f7', marginTop: 10, fontSize: 18 }}
            />
          </label>
          <label style={{ fontWeight: 600, marginBottom: 4 }}>
            <span role="img" aria-label="end"><AccessTimeIcon /></span> End Time
            <input
              type="datetime-local"
              name="end_time"
              value={form.end_time}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: 18, borderRadius: 8, border: '1.5px solid #b3d0f7', marginTop: 10, fontSize: 18 }}
            />
          </label>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontWeight: 600, marginBottom: 4 }}>
            <span role="img" aria-label="subject"><SubjectIcon /></span> Subject
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="e.g. Mathematics"
              required
              style={{ width: '100%', padding: 18, borderRadius: 8, border: '1.5px solid #b3d0f7', marginTop: 10, fontSize: 18 }}
            />
          </label>
          <label style={{ fontWeight: 600, marginBottom: 4 }}>
            <span role="img" aria-label="class"><SchoolIcon /></span> Class Level
            <input
              type="text"
              name="class_level"
              value={form.class_level}
              onChange={handleChange}
              placeholder="e.g. High School"
              required
              style={{ width: '100%', padding: 18, borderRadius: 8, border: '1.5px solid #b3d0f7', marginTop: 10, fontSize: 18 }}
            />
          </label>
          <label style={{ fontWeight: 600, marginBottom: 4 }}>
            <span role="img" aria-label="price"><AttachMoneyIcon /></span> Price Override ($)
            <input
              type="number"
              name="price_override"
              value={form.price_override}
              onChange={handleChange}
              min={0}
              placeholder="e.g. 55"
              style={{ width: '100%', padding: 18, borderRadius: 8, border: '1.5px solid #b3d0f7', marginTop: 10, fontSize: 18 }}
            />
          </label>
        </div>
        <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'center', marginTop: 24 }}>
          <button
            type="submit"
            style={{
              padding: '20px 64px',
              background: 'linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 22,
              border: 'none',
              borderRadius: 10,
              cursor: 'pointer',
              boxShadow: '0 4px 16px #e3eaf7',
              transition: 'background 0.2s',
            }}
          >
            Create Availability
          </button>
        </div>
        {submitted && <div style={{ gridColumn: '1 / -1', color: '#1976d2', marginTop: 16, textAlign: 'center', fontWeight: 600 }}>Availability submitted successfully!</div>}
      </form>
    </div>
  );
}





