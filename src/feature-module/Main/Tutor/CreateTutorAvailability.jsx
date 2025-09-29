import React, { useState, useEffect } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SubjectIcon from '@mui/icons-material/Subject';
import SchoolIcon from '@mui/icons-material/School';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

export default function CreateTutorAvailability() {
  const navigate = useNavigate();
  // Helper to generate a random meeting ID
  function generateMeetingId() {
    // Example: random 10-digit number, or use UUID if preferred
    return Math.random().toString().slice(2, 12);
  }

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
    meeting_id: generateMeetingId(),
    meeting_password: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const { idToken } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [selectedProfileId, setSelectedProfileId] = useState('');
  const [errors, setErrors] = useState({});
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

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
    // Validation
    const newErrors = {};
    if (!form.tutor_profile_id && !selectedProfileId) newErrors.tutor_profile_id = 'Tutor profile is required.';
    if (!form.start_time) newErrors.start_time = 'Start time is required.';
    if (!form.end_time) newErrors.end_time = 'End time is required.';
    if (!form.subject) newErrors.subject = 'Subject is required.';
    if (!form.class_level) newErrors.class_level = 'Class level is required.';
    // Check that end time is after start time
    if (form.start_time && form.end_time) {
      console.log('Validating times:', form.start_time, form.end_time);
      const start = new Date(form.start_time).toLocaleString();
      const end = new Date(form.end_time).toLocaleString();
      console.log('Parsed times:', start, end);
      if (end <= start) {
        newErrors.end_time = 'End time must be after start time.';
      }
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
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
      setShowSuccessModal(true); // <-- show modal on success
    } catch (err) {
      let msg = 'Failed to submit availability.';
      console.log("Error submitting availability:", err);
      if (err?.response?.data) {
        const data = err.response.data;
        console.log("Error response data:", data);
        if (typeof data === 'string') {
          msg = data;
        } else if (data.error) {
          msg = data.error;
        } else if (data.message) {
          msg = data.message;
          console.log("Error message:", msg);
        } else {
          msg = JSON.stringify(data);
        }
      } else if (err?.message) {
        msg = err.message;
      }
      setErrorMessage(msg);
      setErrorModalOpen(true);
    }
  };

  return (
    <>
      {/* Error Modal */}
      {errorModalOpen && (
        <>
          <div
            className="modal fade show"
            style={{
              display: 'block',
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 1055,
              background: 'rgba(0,0,0,0.3)',
              pointerEvents: 'auto',
            }}
            tabIndex="-1"
          >
            <div className="modal-dialog modal-dialog-centered" style={{ pointerEvents: 'auto' }}>
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title text-danger">Error</h5>
                  <button type="button" className="btn-close" onClick={() => setErrorModalOpen(false)}></button>
                </div>
                <div className="modal-body">
                  <p>{errorMessage}</p>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setErrorModalOpen(false)}>Close</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Availability Created Successfully!</h5>
                <button type="button" className="btn-close" onClick={() => setShowSuccessModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Your tutor availability has been created.</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setShowSuccessModal(false);
                    navigate(all_routes.getmytutoravailability);
                  }}
                >
                  Go to Tutor Availabilities
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container-fluid">
        <div className="row align-items-center">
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
          <div className="col text-end">
          </div>
        </div>
        <div className="row py-5">
          <div className="col-lg-12">
            <div className="card" >
              <div className="card-body p-5">
                <h3 className="text-center fw-bold">Create Tutor Availability</h3>
                <form onSubmit={handleSubmit} className="row g-4">
                  {/* Tutor Profile Dropdown */}
                  <div className="col-12">
                    <label className="fw-semibold mb-2">Tutor Profile <span style={{ color: 'red' }}>*</span></label>
                    <select
                      value={selectedProfileId}
                      onChange={handleProfileChange}
                      required
                      className="form-select"
                      style={errors.tutor_profile_id ? { borderColor: 'red' } : {}}
                    >
                      <option value="">Select a profile</option>
                      {(Array.isArray(profiles) ? profiles : []).map(profile => (
                        <option key={profile.id || profile._id} value={profile.id || profile._id}>
                          {profile.name || profile.title || `Profile ${profile.id || profile._id}`}
                        </option>
                      ))}
                    </select>
                    {errors.tutor_profile_id && <div className="text-danger mt-1">{errors.tutor_profile_id}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="fw-semibold mb-2">
                      <AccessTimeIcon className="me-2 text-primary" /> Start Time <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      type="datetime-local"
                      name="start_time"
                      value={form.start_time}
                      onChange={handleChange}
                      required
                      className="form-control"
                      style={errors.start_time ? { borderColor: 'red' } : {}}
                    />
                    {errors.start_time && <div className="text-danger mt-1">{errors.start_time}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="fw-semibold mb-2">
                      <AccessTimeIcon className="me-2 text-primary" /> End Time <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      type="datetime-local"
                      name="end_time"
                      value={form.end_time}
                      onChange={handleChange}
                      required
                      className="form-control"
                      style={errors.end_time ? { borderColor: 'red' } : {}}
                    />
                    {errors.end_time && <div className="text-danger mt-1">{errors.end_time}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="fw-semibold mb-2">
                      <SubjectIcon className="me-2 text-primary" /> Subject <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="e.g. Mathematics"
                      required
                      className="form-control"
                      style={errors.subject ? { borderColor: 'red' } : {}}
                    />
                    {errors.subject && <div className="text-danger mt-1">{errors.subject}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="fw-semibold mb-2">
                      <SchoolIcon className="me-2 text-primary" /> Class Level <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="class_level"
                      value={form.class_level}
                      onChange={handleChange}
                      placeholder="e.g. High School"
                      required
                      className="form-control"
                      style={errors.class_level ? { borderColor: 'red' } : {}}
                    />
                    {errors.class_level && <div className="text-danger mt-1">{errors.class_level}</div>}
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
                      placeholder="e.g. 55 (Leave blank to use profile rate)"
                      className="form-control"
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
                  {/* Meeting ID is now generated automatically and not shown to the user */}
                  {/* <div className="col-md-6">
                  <label className="fw-semibold mb-2">Meeting Password</label>
                  <input
                    type="text"
                    name="meeting_password"
                    value={form.meeting_password}
                    onChange={handleChange}
                    placeholder="CONNECT123"
                    className="form-control form-control-lg"
                  />
                </div> */}
                  <div className="col-12 d-flex justify-content-center mt-3">
                    <button
                      type="submit"
                      className="btn bg-primary btn-lg rounded-pill"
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
    </>
  );
};





