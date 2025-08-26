import React, { useState, useEffect } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SubjectIcon from '@mui/icons-material/Subject';
import SchoolIcon from '@mui/icons-material/School';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CreateTutorAvailability() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    tutor_profile_id: '',
    start_time: '',
    end_time: '',
    subject: '',
    class_level: '',
    price_override: '',
    is_available: true,
    session_type: '1on1',
    max_participants: 1,
    is_recurring: false,
    meeting_platform: 'Zoom',
    meeting_url: '',
    meeting_id: '',
    meeting_password: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const { idToken } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [selectedProfileId, setSelectedProfileId] = useState('');

  useEffect(() => {
    async function fetchProfiles() {
      try {
        const result = await apiService.getAllMyTutorProfiles(idToken);
        // Always set profiles as an array
        let arr = [];
        if (Array.isArray(result?.data)) arr = result.data;
        else if (Array.isArray(result)) arr = result;
        setProfiles(arr);
        console.log('Fetched profiles:', arr);
      } catch (err) {
        setProfiles([]);
      }
    }
    if (idToken) fetchProfiles();
  }, [idToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileChange = (e) => {
    setSelectedProfileId(e.target.value);
    setForm((prev) => ({ ...prev, tutor_profile_id: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    // Ensure tutor_profile_id is set
    // Convert start_time and end_time to ISO 8601 format
    const toISO = (val) => val ? new Date(val).toISOString() : '';
    const url = `${window.location.origin}/session?sessionName=${encodeURIComponent(form.meeting_id)}&userName=${encodeURIComponent(form.meeting_password)}&isHost=true`;

    const payload = {
      ...form,
      tutor_profile_id: form.tutor_profile_id || selectedProfileId,
      start_time: toISO(form.start_time),
      end_time: toISO(form.end_time),
      price_override: form.price_override === '' ? undefined : Number(form.price_override),
      is_available: true,
      session_type: '1on1',
      max_participants: 1,
      is_recurring: form.is_recurring,
      meeting_platform: form.meeting_platform,
      meeting_url: url,
      meeting_id: form.meeting_id,
      meeting_password: form.meeting_password
    };
    console.log('Submitting availability:', payload);
    try {
      await apiService.createTutorAvailability(payload, idToken);
      setSubmitted(true);
    } catch (err) {
      alert('Failed to submit availability.');
    }
  };

  return (
    <div className="container-fluid">
      <div className="row align-items-center mb-4">
        <div className="col-auto">
          <button
            className="btn btn-light rounded-pill"
            style={{ minWidth: 100 }}
            onClick={() => navigate(-1)}
          >
            <i className="isax isax-arrow-left-2 me-1" />
            Back
          </button>
        </div>
        <div className="col text-end">
          {/* You can add other top-right buttons here if needed */}
        </div>
      </div>
      <div className="row py-5">
        <div className="col-lg-12">
          <div className="card shadow-sm border-0 rounded-4" style={{ background: 'linear-gradient(120deg, #fafdff 80%, #e3f0ff 100%)' }}>
            <div className="card-body p-5">
              <h2 className="text-center mb-4 text-primary fw-bold" style={{ letterSpacing: 0.5 }}>Create Tutor Availability</h2>
              <form onSubmit={handleSubmit} className="row g-4">
                {/* Tutor Profile Dropdown */}
                <div className="col-12">
                  <label className="fw-semibold mb-2">Tutor Profile</label>
                  <select
                    value={selectedProfileId}
                    onChange={handleProfileChange}
                    required
                    className="form-select form-select-lg"
                  >
                    <option value="">Select a profile</option>
                    {(Array.isArray(profiles) ? profiles : []).map(profile => (
                      <option key={profile.id || profile._id} value={profile.id || profile._id}>
                        {profile.name || profile.title || `Profile ${profile.id || profile._id}`}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <AccessTimeIcon className="me-2 text-primary" /> Start Time
                  </label>
                  <input
                    type="datetime-local"
                    name="start_time"
                    value={form.start_time}
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <AccessTimeIcon className="me-2 text-primary" /> End Time
                  </label>
                  <input
                    type="datetime-local"
                    name="end_time"
                    value={form.end_time}
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <SubjectIcon className="me-2 text-primary" /> Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="e.g. Mathematics"
                    required
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <SchoolIcon className="me-2 text-primary" /> Class Level
                  </label>
                  <input
                    type="text"
                    name="class_level"
                    value={form.class_level}
                    onChange={handleChange}
                    placeholder="e.g. High School"
                    required
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <AttachMoneyIcon className="me-2 text-primary" /> Price Override ($)
                  </label>
                  <input
                    type="number"
                    name="price_override"
                    value={form.price_override}
                    onChange={handleChange}
                    min={0}
                    placeholder="e.g. 55"
                    className="form-control form-control-lg"
                  />
                </div>
                {/* <div className="col-md-6">
                  <label className="fw-semibold mb-2">Meeting URL</label>
                  <input
                    type="text"
                    name="meeting_url"
                    value={form.meeting_url}
                    onChange={handleChange}
                    placeholder="https://zoom.us/j/1234567890"
                    className="form-control form-control-lg"
                  />
                </div> */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">Meeting ID</label>
                  <input
                    type="text"
                    name="meeting_id"
                    value={form.meeting_id}
                    onChange={handleChange}
                    placeholder="123-456-7890"
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">Meeting Password</label>
                  <input
                    type="text"
                    name="meeting_password"
                    value={form.meeting_password}
                    onChange={handleChange}
                    placeholder="CONNECT123"
                    className="form-control form-control-lg"
                  />
                </div>
                <div className="col-12 d-flex justify-content-center mt-3">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg px-5 py-3 fw-bold shadow-sm bg-secondary"
                    style={{ borderRadius: 10 }}
                  >
                    Create Availability
                  </button>
                </div>
                {submitted && (
                  <div className="col-12 text-center mt-2">
                    <span className="text-primary fw-semibold">Availability submitted successfully!</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};





