import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { all_routes } from "../router/all_routes";
import apiService from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";

// Interface for the session data based on API response
interface HomeworkSession {
  id: string;
  homework_booking_id: string;
  slot_id: string;
  session_booking_id: string | null;
  user_id: string;
  status: 'scheduled' | 'confirmed' | 'attended' | 'missed' | 'cancelled';
  joined_at: string | null;
  left_at: string | null;
  attendance_duration_minutes: number | null;
  student_notes: string | null;
  tutor_notes: string | null;
  session_rating: number | null;
  created_at: string;
  updated_at: string;
  room_type: string;
  room_name: string;
  slot_date: string;
  start_time: string;
  end_time: string;
  zoom_meeting_id: string;
  zoom_password: string;
  package_name: string;
  subject: string;
  grade_level: string;
}

interface SessionsResponse {
  success: boolean;
  sessions: HomeworkSession[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    has_more: boolean;
  };
}

const HomeworkMysessions = () => {
  const { idToken } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<HomeworkSession[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiUser, setApiUser] = useState<any>(null);
  const [filters, setFilters] = useState({
    status: '',
    upcoming: false
  });
  
  // Removed view mode - using list view only
  
  // Modal states for session details
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<HomeworkSession | null>(null);
  
  // Rating modal states
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [sessionRating, setSessionRating] = useState(5);
  const [ratingLoading, setRatingLoading] = useState(false);

  const route = all_routes;

  const fetchUserData = async () => {
    if (!idToken) return;
    
    try {
      const userData = await apiService.getProfile(idToken);
      setApiUser(userData);
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  const fetchSessions = async () => {
    if (!idToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const filterParams: any = {};
      if (filters.status) filterParams.status = filters.status;
      if (filters.upcoming) filterParams.upcoming = true;

      console.log('Fetching sessions with filters:', filterParams); // Debug log

      const response: SessionsResponse = await apiService.getMyHomeworkEnrollments(idToken, filterParams);
      
      if (response.success) {
        let filteredSessions = response.sessions || [];
        
        // If API doesn't handle upcoming filter, do it client-side as fallback
        if (filters.upcoming && filteredSessions.length > 0) {
          const now = new Date();
          filteredSessions = filteredSessions.filter(session => {
            const sessionDate = new Date(`${session.slot_date.split('T')[0]}T${session.start_time}`);
            return sessionDate > now;
          });
        }
        
        setSessions(filteredSessions);
        console.log('Filtered sessions:', filteredSessions.length); // Debug log
      } else {
        setError('Failed to fetch sessions');
      }
    } catch (err) {
      console.error('Error fetching sessions:', err);
      setError('Failed to load sessions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Initial load - fetch user data and sessions when component mounts or user logs in
  useEffect(() => {
    if (idToken) {
      fetchUserData();
      fetchSessions();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idToken]);

  // Filter changes - re-fetch sessions when filters change
  useEffect(() => {
    if (idToken) {
      fetchSessions();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      upcoming: false
    });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${period}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'scheduled':
        return 'bg-primary';
      case 'confirmed':
        return 'bg-success';
      case 'attended':
        return 'bg-info';
      case 'missed':
        return 'bg-warning';
      case 'cancelled':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

  const getRoomTypeIcon = (roomType: string) => {
    switch (roomType.toLowerCase()) {
      case 'math':
        return 'fa-calculator';
      case 'science':
        return 'fa-microscope';
      case 'english':
        return 'fa-book-open';
      case 'history':
        return 'fa-landmark';
      case 'physics':
        return 'fa-atom';
      case 'chemistry':
        return 'fa-flask';
      case 'biology':
        return 'fa-dna';
      default:
        return 'fa-chalkboard-teacher';
    }
  };

  const handleViewDetails = (session: HomeworkSession) => {
    setSelectedSession(session);
    setShowDetailsModal(true);
  };

  const handleRateSession = (session: HomeworkSession) => {
    setSelectedSession(session);
    setSessionRating(session.session_rating || 5);
    setShowRatingModal(true);
  };

  const submitRating = async () => {
    if (!selectedSession || !idToken) return;

    setRatingLoading(true);
    try {
      await apiService.updateHomeworkEnrollment(selectedSession.id, {
        session_rating: sessionRating
      }, idToken);

      // Update the session in local state
      setSessions(prev => prev.map(session => 
        session.id === selectedSession.id 
          ? { ...session, session_rating: sessionRating }
          : session
      ));

      setShowRatingModal(false);
      alert('Rating submitted successfully!');
    } catch (error) {
      console.error('Error submitting rating:', error);
      alert('Failed to submit rating. Please try again.');
    } finally {
      setRatingLoading(false);
    }
  };

  const cancelEnrollment = async (sessionId: string) => {
    if (!idToken || !window.confirm('Are you sure you want to cancel this session?')) return;

    try {
      await apiService.cancelHomeworkEnrollment(sessionId, idToken);
      
      // Refresh sessions
      await fetchSessions();
      alert('Session cancelled successfully');
    } catch (error) {
      console.error('Error cancelling session:', error);
      alert('Failed to cancel session. Please try again.');
    }
  };

  const isUpcoming = (session: HomeworkSession) => {
    const sessionDate = new Date(`${session.slot_date.split('T')[0]}T${session.start_time}`);
    return sessionDate > new Date();
  };

  // Removed canJoinSession function - Join Session button is always available

  const handleJoinSession = (session: HomeworkSession) => {
    console.log('Joining session:', session);
    console.log('API User:', apiUser);
    
    if (!apiUser?.data?.display_name) {
      alert('User profile not loaded. Please try again.');
      return;
    }

    const params = new URLSearchParams({
      sessionName: session.zoom_meeting_id || '',
      userName: apiUser.data.display_name || '',
      isHost: '0', // Students are always participants (0), not hosts (1)
      bookingId: session.id,
    });
    
    console.log('Navigation params:', params.toString());
    navigate(`/session?${params.toString()}`);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          {/* Desktop Layout */}
          <div className="d-none d-md-flex justify-content-between align-items-center">
            <div>
              <h3 className="mb-1">
                <i className="fas fa-calendar-check me-2 text-primary"></i>
                My Homework Sessions
              </h3>
              <p className="text-muted mb-0">Manage your scheduled tutoring sessions</p>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <Link to={route.homeworkGrid} className="btn btn-primary">
                <i className="fas fa-plus me-2"></i>
                Book Session
              </Link>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="d-md-none">
            <div className="text-center mb-3">
              <h4 className="mb-1">
                <i className="fas fa-calendar-check me-2 text-primary"></i>
                My Sessions
              </h4>
              <p className="text-muted mb-0 small">Manage your tutoring sessions</p>
            </div>
            <div className="d-grid">
              <Link to={route.homeworkGrid} className="btn btn-primary">
                <i className="fas fa-plus me-2"></i>
                Book New Session
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">
                <i className="fas fa-filter me-2 text-primary"></i>
                Filter Sessions
              </h5>
              <div className="row g-3">
                <div className="col-md-4 col-12">
                  <label className="form-label">Status</label>
                  <select
                    name="status"
                    value={filters.status}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Statuses</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="attended">Attended</option>
                    <option value="missed">Missed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="col-md-4 col-12">
                  <label className="form-label">Show Only</label>
                  <div className="form-check mt-2">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      name="upcoming"
                      checked={filters.upcoming}
                      onChange={handleFilterChange}
                      id="upcomingFilter"
                    />
                    <label className="form-check-label" htmlFor="upcomingFilter">
                      Upcoming Sessions Only
                    </label>
                  </div>
                </div>
                <div className="col-md-4 col-12 d-flex align-items-end">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="btn btn-outline-secondary w-100 w-md-auto"
                  >
                    <i className="fas fa-times me-1"></i>
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger">
          <i className="fas fa-exclamation-circle me-2"></i>
          {error}
        </div>
      )}

      {/* Sessions Display - Desktop Table View */}
      <div className="row">
        <div className="col-12">
          {sessions.length > 0 ? (
            <>
              {/* Desktop Layout - Hidden on mobile */}
              <div className="d-none d-md-block">
                <div className="card border-0 shadow-sm">
                  <div className="card-header bg-light">
                    <h6 className="card-title mb-0">
                      <i className="fas fa-list me-2"></i>
                      Sessions List ({sessions.length} sessions)
                    </h6>
                  </div>
                  <div className="card-body p-0">
                    <div className="table-responsive">
                      <table className="table table-hover mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Session</th>
                            <th>Date & Time</th>
                            <th>Subject</th>
                            <th>Package</th>
                            <th>Status</th>
                            <th>Rating</th>
                            <th>Zoom Meet</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sessions.map((session) => (
                            <tr key={session.id}>
                              <td>
                                <div className="d-flex align-items-center">
                                  <i className={`fas ${getRoomTypeIcon(session.room_type)} text-primary me-2`}></i>
                                  <div>
                                    <div className="fw-bold">{session.room_name}</div>
                                    <small className="text-muted text-capitalize">
                                      {session.grade_level} Level
                                    </small>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <div>
                                  <div className="fw-medium">
                                    {new Date(session.slot_date).toLocaleDateString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      year: 'numeric'
                                    })}
                                  </div>
                                  <small className="text-muted">
                                    {formatTime(session.start_time)} - {formatTime(session.end_time)}
                                  </small>
                                  {isUpcoming(session) && (
                                    <div>
                                      <span className="badge bg-warning text-dark badge-sm">
                                        <i className="fas fa-clock me-1"></i>
                                        Upcoming
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td>
                                <span className="badge bg-light text-primary text-capitalize">
                                  {session.room_type}
                                </span>
                              </td>
                              <td>
                                <span className="badge bg-info text-white">
                                  {session.package_name}
                                </span>
                              </td>
                              <td>
                                <span className={`badge text-white ${getStatusBadgeClass(session.status)}`}>
                                  {session.status.toUpperCase()}
                                </span>
                              </td>
                              <td>
                                {session.session_rating ? (
                                  <div className="text-warning">
                                    {Array.from({ length: 5 }, (_, i) => (
                                      <i
                                        key={i}
                                        className={`fas fa-star ${i < session.session_rating! ? 'text-warning' : 'text-muted'}`}
                                      ></i>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="text-muted">-</span>
                                )}
                              </td>
                              <td>
                                <div className="text-center">
                                  <button 
                                    className="btn btn-primary btn-sm"
                                    onClick={() => handleJoinSession(session)}
                                    title="Join Zoom Session"
                                  >
                                    <i className="fas fa-video me-1"></i>
                                    Join Session
                                  </button>
                
                                </div>
                              </td>
                              <td>
                                <div className="d-flex gap-1">
                                  <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => handleViewDetails(session)}
                                    title="View Details"
                                  >
                                    <i className="fas fa-eye"></i>
                                  </button>

                                  {session.status === 'attended' && !session.session_rating && (
                                    <button
                                      className="btn btn-warning btn-sm"
                                      onClick={() => handleRateSession(session)}
                                      title="Rate Session"
                                    >
                                      <i className="fas fa-star"></i>
                                    </button>
                                  )}

                                  {(session.status === 'scheduled' || session.status === 'confirmed') && isUpcoming(session) && (
                                    <button
                                      className="btn btn-outline-danger btn-sm"
                                      onClick={() => cancelEnrollment(session.id)}
                                      title="Cancel Session"
                                    >
                                      <i className="fas fa-times"></i>
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Layout - Hidden on desktop */}
              <div className="d-md-none">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="mb-0">
                    <i className="fas fa-list me-2"></i>
                    My Sessions ({sessions.length})
                  </h6>
                </div>
                
                <div className="row g-3">
                  {sessions.map((session) => (
                    <div key={session.id} className="col-12">
                      <div className="card border-0 shadow-sm">
                        <div className="card-body p-3">
                          {/* Header Row */}
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div className="d-flex align-items-center">
                              <i className={`fas ${getRoomTypeIcon(session.room_type)} text-primary me-2 fa-lg`}></i>
                              <div>
                                <h6 className="mb-0 fw-bold">{session.room_name}</h6>
                                <small className="text-muted text-capitalize">
                                  {session.grade_level} Level • {session.room_type}
                                </small>
                              </div>
                            </div>
                            <div className="text-end">
                              <span className={`badge text-white ${getStatusBadgeClass(session.status)} mb-1`}>
                                {session.status.toUpperCase()}
                              </span>
                              {isUpcoming(session) && (
                                <div>
                                  <span className="badge bg-warning text-dark">
                                    <i className="fas fa-clock me-1"></i>
                                    Upcoming
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Date & Time */}
                          <div className="row mb-3">
                            <div className="col-6">
                              <small className="text-muted d-block">Date</small>
                              <div className="fw-medium">
                                {new Date(session.slot_date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </div>
                            </div>
                            <div className="col-6">
                              <small className="text-muted d-block">Time</small>
                              <div className="fw-medium">
                                {formatTime(session.start_time)} - {formatTime(session.end_time)}
                              </div>
                            </div>
                          </div>

                          {/* Package & Rating */}
                          <div className="row mb-3">
                            <div className="col-6">
                              <small className="text-muted d-block">Package</small>
                              <span className="badge bg-info text-white">
                                {session.package_name}
                              </span>
                            </div>
                            <div className="col-6">
                              <small className="text-muted d-block">Rating</small>
                              {session.session_rating ? (
                                <div className="text-warning">
                                  {Array.from({ length: 5 }, (_, i) => (
                                    <i
                                      key={i}
                                      className={`fas fa-star ${i < session.session_rating! ? 'text-warning' : 'text-muted'}`}
                                    ></i>
                                  ))}
                                </div>
                              ) : (
                                <span className="text-muted">Not rated</span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="d-grid gap-2">
                            <button 
                              className="btn btn-primary"
                              onClick={() => handleJoinSession(session)}
                            >
                              <i className="fas fa-video me-2"></i>
                              Join Session
                            </button>
                            
                            <div className="d-flex gap-2">
                              <button
                                className="btn btn-outline-primary flex-fill"
                                onClick={() => handleViewDetails(session)}
                              >
                                <i className="fas fa-eye me-1"></i>
                                Details
                              </button>

                              {session.status === 'attended' && !session.session_rating && (
                                <button
                                  className="btn btn-warning flex-fill"
                                  onClick={() => handleRateSession(session)}
                                >
                                  <i className="fas fa-star me-1"></i>
                                  Rate
                                </button>
                              )}

                              {(session.status === 'scheduled' || session.status === 'confirmed') && isUpcoming(session) && (
                                <button
                                  className="btn btn-outline-danger flex-fill"
                                  onClick={() => cancelEnrollment(session.id)}
                                >
                                  <i className="fas fa-times me-1"></i>
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
            
          ) : (
            <div className="text-center py-5">
              <div className="text-muted">
                <i className="fas fa-calendar-times fa-3x mb-3"></i>
                <h5>No Sessions Found</h5>
                <p>You haven't booked any homework sessions yet.</p>
                <Link to={route.homeworkGrid} className="btn btn-primary">
                  <i className="fas fa-plus me-2"></i>
                  Book Your First Session
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Session Details Modal */}
      {showDetailsModal && selectedSession && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-info-circle me-2"></i>
                  Session Details
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowDetailsModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Session Information</h6>
                    <table className="table table-borderless">
                      <tbody>
                        <tr>
                          <td className="fw-medium">Room:</td>
                          <td>{selectedSession.room_name}</td>
                        </tr>
                        <tr>
                          <td className="fw-medium">Subject:</td>
                          <td className="text-capitalize">{selectedSession.room_type}</td>
                        </tr>
                        <tr>
                          <td className="fw-medium">Grade Level:</td>
                          <td className="text-capitalize">{selectedSession.grade_level}</td>
                        </tr>
                        <tr>
                          <td className="fw-medium">Date:</td>
                          <td>{formatDate(selectedSession.slot_date)}</td>
                        </tr>
                        <tr>
                          <td className="fw-medium">Time:</td>
                          <td>{formatTime(selectedSession.start_time)} - {formatTime(selectedSession.end_time)}</td>
                        </tr>
                        <tr>
                          <td className="fw-medium">Package:</td>
                          <td>{selectedSession.package_name}</td>
                        </tr>
                        <tr>
                          <td className="fw-medium">Status:</td>
                          <td>
                            <span className={`badge text-white ${getStatusBadgeClass(selectedSession.status)}`}>
                              {selectedSession.status.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Additional Information</h6>
                    
                    {selectedSession.student_notes && (
                      <div className="mb-3">
                        <strong>Your Notes:</strong>
                        <p className="text-muted mt-1">{selectedSession.student_notes}</p>
                      </div>
                    )}

                    {selectedSession.tutor_notes && (
                      <div className="mb-3">
                        <strong>Tutor Notes:</strong>
                        <p className="text-muted mt-1">{selectedSession.tutor_notes}</p>
                      </div>
                    )}

                    {selectedSession.zoom_meeting_id && (
                      <div className="mb-3">
                        <strong>Zoom Details:</strong>
                        <p className="text-muted mt-1">
                          Meeting ID: {selectedSession.zoom_meeting_id}<br />
                          Password: {selectedSession.zoom_password}
                        </p>
                      </div>
                    )}

                    {selectedSession.session_rating && (
                      <div className="mb-3">
                        <strong>Your Rating:</strong>
                        <div className="text-warning mt-1">
                          {Array.from({ length: 5 }, (_, i) => (
                            <i
                              key={i}
                              className={`fas fa-star ${i < selectedSession.session_rating! ? 'text-warning' : 'text-muted'}`}
                            ></i>
                          ))}
                          <span className="ms-2 text-muted">({selectedSession.session_rating}/5)</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowDetailsModal(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rating Modal */}
      {showRatingModal && selectedSession && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-star me-2"></i>
                  Rate Your Session
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowRatingModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="text-center mb-4">
                  <h6>How was your session with {selectedSession.room_name}?</h6>
                  <p className="text-muted">{formatDate(selectedSession.slot_date)} - {formatTime(selectedSession.start_time)}</p>
                </div>

                <div className="text-center mb-4">
                  <div className="rating-stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <i
                        key={i}
                        className={`fas fa-star fa-2x mx-1 ${i < sessionRating ? 'text-warning' : 'text-muted'}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSessionRating(i + 1)}
                      ></i>
                    ))}
                  </div>
                  <p className="mt-2 text-muted">Click on stars to rate (1-5)</p>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowRatingModal(false)}>
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  disabled={ratingLoading}
                  onClick={submitRating}
                >
                  {ratingLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check me-2"></i>
                      Submit Rating
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HomeworkMysessions;