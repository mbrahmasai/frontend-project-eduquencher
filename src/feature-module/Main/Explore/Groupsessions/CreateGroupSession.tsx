import React, { useState, useEffect } from 'react';
import apiService from '../../../../services/api/api.service';
import { useAuth } from '../../../../context/AuthContext';
import { FaUserTie, FaBook, FaTags, FaLayerGroup, FaClock, FaUsers, FaDollarSign, FaClipboardList, FaGraduationCap, FaIdBadge, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export interface TutorProfile {
  id: string;
  user_id: string;
  title: string;
  specialization: string[];
  experience_years: number;
  education: string[];
  certifications: string[];
  hourly_rate: string;
  currency: string;
  package_deals: any;
  bio: string;
  teaching_philosophy: string | null;
  languages: string[];
  timezone: string;
  total_sessions: number;
  total_hours_taught: number;
  avg_rating: string;
  total_reviews: number;
  availability_schedule: any;
  buffer_time_minutes: number;
  advance_booking_days: number;
  cancellation_hours: number;
  reschedule_hours: number;
  is_active: boolean;
  is_verified: boolean;
  verification_date: string | null;
  created_at: string;
  updated_at: string;
}

export default function CreateGroupSession() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    subject: '',
    topic: '',
    start_time: '',
    end_time: '',
    max_participants: '',
    min_participants: '',
    price_per_participant: '',
    difficulty_level: '',
    class_level: '',
    prerequisites: '',
    learning_objectives: '',
    is_public: true,
    tutor_profile_id: '',
    meeting_platform: 'zoom',
    meeting_url: '',
    meeting_id: '',
    meeting_password: ''
  });
  const [profiles, setProfiles] = useState<TutorProfile[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const { idToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProfiles() {
      try {
        const result = await apiService.getAllMyTutorProfiles(idToken!);
        const arr: TutorProfile[] = Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result)
          ? result
          : [];
        setProfiles(arr);
      } catch {
        setProfiles([]);
      }
    }
    if (idToken) fetchProfiles();
  }, [idToken]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' && e.target instanceof HTMLInputElement ? e.target.checked : value
    }));
  };

  const toISO = (val: string) => (val ? new Date(val).toISOString() : '');
  const url = `${window.location.origin}/session?sessionName=${encodeURIComponent(form.meeting_id)}&userName=${encodeURIComponent(form.meeting_password)}&isHost=true`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);

    const payload = {
      title: form.title,
      description: form.description,
      session_type: 'group',
      subject: form.subject,
      topic: form.topic,
      scheduled_at: toISO(form.start_time),
      start_time: toISO(form.start_time),
      end_time: toISO(form.end_time),
      duration_minutes: getDurationInMinutes(form.start_time, form.end_time),
      max_participants: Number(form.max_participants),
      min_participants: Number(form.min_participants),
      price_per_participant: Number(form.price_per_participant),
      difficulty_level: form.difficulty_level,
      class_level: form.class_level,
      prerequisites: form.prerequisites,
      learning_objectives: form.learning_objectives.split('\n').map((s) => s.trim()).filter(Boolean),
      is_public: form.is_public,
      tutor_profile_id: form.tutor_profile_id,
      meeting_platform: form.meeting_platform,
      meeting_url: url,
      meeting_id: form.meeting_id,
      meeting_password: form.meeting_password
    };

    console.log('Submitting group session:', payload);
    try {
      await apiService.createGroupSession(payload, idToken ?? '');
      setSubmitted(true);
    } catch {
      alert('Failed to create group session.');
    }
  };

  const getDurationInMinutes = (start: string | Date, end: string | Date): number => {
    const startTime = new Date(start).getTime();
    const endTime = new Date(end).getTime();
    return Math.floor((endTime - startTime) / (1000 * 60));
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
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body p-5">
              <h2 className="text-center mb-4 text-primary fw-bold">Create Group Session</h2>
              <form onSubmit={handleSubmit} className="row g-4">

                {/* Tutor Profile */}
                <div className="col-12">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaUserTie className="me-2 text-primary"/>Tutor Profile</label>
                  <select
                    name="tutor_profile_id"
                    value={form.tutor_profile_id}
                    onChange={handleChange}
                    required
                    className="form-select form-select-lg"
                  >
                    <option value="">Select a profile</option>
                    {profiles.map((profile) => (
                      <option key={profile.id} value={profile.id}>
                        {profile.title || `Profile ${profile.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Title */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaTags className="me-2 text-primary"/>Title</label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    placeholder="Enter session title"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Subject */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaBook className="me-2 text-primary"/>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    placeholder="Enter subject (e.g., Mathematics)"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Topic */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaLayerGroup className="me-2 text-primary"/>Topic</label>
                  <input
                    type="text"
                    name="topic"
                    value={form.topic}
                    placeholder="Enter topic for the session"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Price */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaDollarSign className="me-2 text-primary"/>Price per Participant ($)</label>
                  <input
                    type="number"
                    name="price_per_participant"
                    value={form.price_per_participant}
                    placeholder="Price per participant in USD"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Difficulty */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaGraduationCap className="me-2 text-primary"/>Difficulty Level</label>
                  <input
                    type="text"
                    name="difficulty_level"
                    value={form.difficulty_level}
                    onChange={handleChange}
                    placeholder="e.g. beginner, intermediate, advanced"
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Class Level */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaGraduationCap className="me-2 text-primary"/>Class Level</label>
                  <input
                    type="text"
                    name="class_level"
                    value={form.class_level}
                    placeholder="Class level (e.g., Grade 10)"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Start Time */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaClock className="me-2 text-primary"/>Start Time</label>
                  <input
                    type="datetime-local"
                    name="start_time"
                    value={form.start_time}
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* End Time */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaClock className="me-2 text-primary"/>End Time</label>
                  <input
                    type="datetime-local"
                    name="end_time"
                    value={form.end_time}
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Max Participants */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaUsers className="me-2 text-primary"/>Max Participants</label>
                  <input
                    type="number"
                    name="max_participants"
                    value={form.max_participants}
                    placeholder="Maximum number of participants"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Min Participants */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaUsers className="me-2 text-primary"/>Min Participants</label>
                  <input
                    type="number"
                    name="min_participants"
                    value={form.min_participants}
                    placeholder="Minimum number of participants"
                    onChange={handleChange}
                    required
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Prerequisites */}
                <div className="col-12">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaClipboardList className="me-2 text-primary"/>Prerequisites</label>
                  <textarea
                    name="prerequisites"
                    value={form.prerequisites}
                    placeholder="List any prerequisites (one per line)"
                    onChange={handleChange}
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Learning Objectives */}
                <div className="col-12">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaClipboardList className="me-2 text-primary"/>Learning Objectives (one per line)</label>
                  <textarea
                    name="learning_objectives"
                    value={form.learning_objectives}
                    placeholder="List learning objectives (one per line)"
                    onChange={handleChange}
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Meeting ID */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaIdBadge className="me-2 text-primary"/>Meeting ID</label>
                  <input
                    type="text"
                    name="meeting_id"
                    value={form.meeting_id}
                    placeholder="Enter meeting ID (e.g., Zoom ID)"
                    onChange={handleChange}
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Meeting Password */}
                <div className="col-md-6">
                  <label className="fw-semibold mb-2 d-flex align-items-center"><FaLock className="me-2 text-primary"/>Meeting Password</label>
                  <input
                    type="text"
                    name="meeting_password"
                    value={form.meeting_password}
                    placeholder="Enter meeting password"
                    onChange={handleChange}
                    className="form-control form-control-lg"
                  />
                </div>

                {/* Is Public */}
                <div className="col-12 d-flex align-items-center">
                    <FaUsers className="me-2 text-primary" />
                    <label className="fw-semibold mb-0 me-2">Public Session?</label>
                    <input
                        type="checkbox"
                        name="is_public"
                        checked={form.is_public}
                        onChange={handleChange}
                    />
                </div>

                {/* Submit */}
                <div className="col-12 d-flex justify-content-center mt-3">
                  <button type="submit" className="btn btn-primary btn-lg px-5 py-3 fw-bold">
                    Create Group Session
                  </button>
                </div>

                {submitted && (
                  <div className="col-12 text-center mt-2">
                    <span className="text-success fw-semibold">Group session created successfully!</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}