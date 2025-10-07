import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { all_routes } from '../router/all_routes';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../services/api/api.service';
import InstructorSettingsLink from '../Instructor/instructor-settings/settings-link/instructorSettingsLink';

// Define interfaces matching the actual API response
interface BookingItem {
  id: string;
  user_id: string;
  package_id: string;
  stripe_payment_intent_id: string;
  stripe_session_id?: string;
  package_name: string;
  package_price: string;
  sessions_total: number;
  sessions_remaining: number;
  hours_per_session: string;
  grade_level: string;
  subject: string;
  needs_test_prep: boolean;
  preferred_days: string[];
  additional_notes: string;
  status: string;
  payment_status: string;
  expires_at: string;
  activated_at: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

interface BookingsResponse {
  success: boolean;
  bookings: BookingItem[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
  };
}

const HomeworkMyBookings = () => {
  const { idToken } = useAuth();
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (idToken) {
      fetchBookings();
    }
  }, [idToken]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchBookings = async () => {
    if (!idToken) return;
    
    setLoading(true);
    setError(null);
    
    try {
      console.log('Fetching homework bookings...');
      const response: BookingsResponse = await apiService.getMyHomeworkBookings(idToken);
      console.log('Bookings response:', response);
      
      if (response.success && response.bookings) {
        setBookings(response.bookings);
      } else {
        setError('Failed to load bookings');
      }
    } catch (err: any) {
      console.error('Error fetching bookings:', err);
      setError('Failed to load bookings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Utility function for future use
  // const formatDateTime = (dateString: string) => {
  //   return new Date(dateString).toLocaleString('en-US', {
  //     year: 'numeric',
  //     month: 'short',
  //     day: 'numeric',
  //     hour: '2-digit',
  //     minute: '2-digit',
  //   });
  // };

  const getStatusBadgeClass = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'badge bg-success';
      case 'pending':
        return 'badge bg-warning text-dark';
      case 'failed':
        return 'badge bg-danger';
      case 'expired':
        return 'badge bg-secondary';
      case 'cancelled':
        return 'badge bg-dark';
      default:
        return 'badge bg-light text-dark';
    }
  };

  const getSubjectColor = (subject: string) => {
    // All subjects use primary color for consistency
    return 'primary';
  };

  const isExpiringSoon = (expiresAt: string) => {
    const expiryDate = new Date(expiresAt);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0;
  };

  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt) < new Date();
  };

  if (!idToken) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="alert alert-warning">
              <h4>Authentication Required</h4>
              <p>Please log in to view your homework bookings.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading your homework bookings...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="alert alert-danger">
              <h4>Error Loading Bookings</h4>
              <p>{error}</p>
              <button className="btn btn-outline-danger" onClick={fetchBookings}>
                <i className="fas fa-retry me-2"></i>
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="mb-3">
                <h5>Settings</h5>
              </div>
              <InstructorSettingsLink />
              
              <div className="mt-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h4 className="mb-1">My Homework Bookings</h4>
                    <p className="text-muted mb-0 small">
                      Manage your homework package bookings and track sessions
                    </p>
                  </div>
                </div>

                {/* Summary Stats */}
                <div className="row mb-4">
                  <div className="col-lg-3 col-md-6 mb-3">
                    <div className="card border-0 bg-light" style={{ overflow: 'hidden' }}>
                      <div className="card-body text-center">
                        <h6 className="card-title mb-2 text-primary small text-nowrap ">Total Bookings</h6>
                        <h5 className="mb-0 text-primary">{bookings.length}</h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-6 mb-3">
                    <div className="card border-0 bg-light" style={{ overflow: 'hidden' }}>
                      <div className="card-body text-center">
                        <h6 className="card-title mb-2 text-primary small text-nowrap">Total Sessions</h6>
                        <h5 className="mb-0 text-primary">
                          {bookings.reduce((sum, booking) => sum + booking.sessions_total, 0)}
                        </h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-6 mb-3">
                    <div className="card border-0 bg-light" style={{ overflow: 'hidden' }}>
                      <div className="card-body text-center">
                        <h6 className="card-title mb-2 text-primary small  text-nowrap">Sessions Remaining</h6>
                        <h5 className="mb-0 text-primary">
                          {bookings.reduce((sum, booking) => sum + booking.sessions_remaining, 0)}
                        </h5>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-6 mb-3">
                    <div className="card border-0 bg-light" style={{ overflow: 'hidden' }}>
                      <div className="card-body text-center">
                        <h6 className="card-title mb-2 text-primary small text-nowrap">Total Spent</h6>
                        <h5 className="mb-0 text-primary">
                          ${bookings.reduce((sum, booking) => sum + parseFloat(booking.package_price), 0).toFixed(2)}
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>

                {bookings.length === 0 ? (
                  <div className="card">
                    <div className="card-body text-center py-5">
                      <i className="fas fa-book fa-4x text-muted mb-3"></i>
                      <h5>No Homework Bookings Found</h5>
                      <p className="text-muted mb-4 small">
                        You haven't purchased any homework packages yet.
                      </p>
                      <a href="/homework/packages" className="btn btn-primary">
                        <i className="fas fa-plus me-2"></i>
                        Browse Packages
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="card">
                    <div className="card-body p-3">
                      <div className="list-group list-group-flush">
                        {bookings.map((booking, index) => (
                          <div key={booking.id} className={`list-group-item py-4 px-3 mb-3 border-bottom ${index === bookings.length - 1 ? 'border-bottom-0' : ''} ${isExpired(booking.expires_at) ? 'border-start border-danger border-3' : isExpiringSoon(booking.expires_at) ? 'border-start border-warning border-3' : ''}`}>
                            
                            {/* Desktop Layout - Hidden on mobile */}
                            <div className="d-none d-md-block">
                              <div className="row align-items-center">
                                <div className="col-md-8">
                                  <div className="d-flex align-items-center mb-2">
                                    <i className={`fas fa-graduation-cap text-${getSubjectColor(booking.subject)} me-2`}></i>
                                    <h6 className="mb-0 me-3">{booking.package_name}</h6>
                                    <span className={getStatusBadgeClass(booking.payment_status)}>
                                      {booking.payment_status.toUpperCase()}
                                    </span>
                                  </div>
                                  
                                  <div className="row mb-2">
                                    <div className="col-sm-3">
                                      <small className="text-muted">Subject</small>
                                      <div>
                                        <span className={`badge bg-${getSubjectColor(booking.subject)} me-2`}>
                                          {booking.subject.replace('_', '/')}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="col-sm-2">
                                      <small className="text-muted">Grade</small>
                                      <div className="fw-bold">{booking.grade_level}</div>
                                    </div>
                                    <div className="col-sm-2">
                                      <small className="text-muted">Price</small>
                                      <div className="fw-bold text-success">${booking.package_price}</div>
                                    </div>
                                    <div className="col-sm-2">
                                      <small className="text-muted">Hours</small>
                                      <div className="fw-bold">{booking.hours_per_session}h</div>
                                    </div>
                                    <div className="col-sm-3">
                                      <small className="text-muted">Sessions</small>
                                      <div className="fw-bold">
                                        {booking.sessions_total - booking.sessions_remaining}/{booking.sessions_total} used
                                      </div>
                                    </div>
                                  </div>

                                  <div className="mb-2">
                                    <div className="progress" style={{ height: '6px' }}>
                                      <div 
                                        className="progress-bar bg-primary" 
                                        role="progressbar" 
                                        style={{ 
                                          width: `${((booking.sessions_total - booking.sessions_remaining) / booking.sessions_total) * 100}%` 
                                        }}
                                      ></div>
                                    </div>
                                  </div>

                                  <div className="d-flex flex-wrap gap-2 mb-2">
                                    <span className={`badge ${booking.sessions_remaining > 0 ? 'bg-success' : 'bg-secondary'}`}>
                                      {booking.sessions_remaining} sessions remaining
                                    </span>
                                    {booking.needs_test_prep && (
                                      <span className="badge bg-info">
                                        <i className="fas fa-clipboard-check me-1"></i>
                                        Test Prep
                                      </span>
                                    )}
                                  </div>

                                  <div className="row small text-muted">
                                    <div className="col-sm-6">
                                      <i className="fas fa-calendar-plus me-1"></i>
                                      <strong>Activated:</strong> {formatDate(booking.activated_at)}
                                    </div>
                                    <div className="col-sm-6">
                                      <i className="fas fa-calendar-times me-1"></i>
                                      <strong>Expires:</strong> 
                                      <span className={isExpired(booking.expires_at) ? 'text-danger ms-1' : isExpiringSoon(booking.expires_at) ? 'text-warning ms-1' : 'ms-1'}>
                                        {formatDate(booking.expires_at)}
                                        {isExpired(booking.expires_at) && <span className="badge bg-danger ms-1 small">EXPIRED</span>}
                                        {isExpiringSoon(booking.expires_at) && !isExpired(booking.expires_at) && <span className="badge bg-warning text-dark ms-1 small">EXPIRING SOON</span>}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-md-4">
                                  <div className="d-grid d-md-flex justify-content-md-end">
                                    {booking.sessions_remaining > 0 && !isExpired(booking.expires_at) ? (
                                      <Link 
                                        to={all_routes.homeworkGrid} 
                                        className="btn btn-primary btn-sm"
                                      >
                                        <i className="fas fa-calendar-plus me-1"></i>
                                        Book Session
                                      </Link>
                                    ) : (
                                      <button className="btn btn-secondary btn-sm" disabled>
                                        <i className="fas fa-ban me-1"></i>
                                        {isExpired(booking.expires_at) ? 'Expired' : 'No Sessions Left'}
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Mobile Layout - Hidden on desktop */}
                            <div className="d-md-none">
                              {/* Header Section */}
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <div className="d-flex align-items-center">
                                  <i className={`fas fa-graduation-cap text-${getSubjectColor(booking.subject)} me-2`}></i>
                                  <h6 className="mb-0 me-3">{booking.package_name}</h6>
                                </div>
                                <span className={getStatusBadgeClass(booking.payment_status)}>
                                  {booking.payment_status.toUpperCase()}
                                </span>
                              </div>

                              {/* Mobile Information Grid */}
                              <div className="row g-3 mb-3">
                                <div className="col-6">
                                  <small className="text-muted d-block">Subject</small>
                                  <span className={`badge bg-${getSubjectColor(booking.subject)} mt-1`}>
                                    {booking.subject.replace('_', '/')}
                                  </span>
                                </div>
                                <div className="col-6">
                                  <small className="text-muted d-block">Grade</small>
                                  <div className="fw-bold">{booking.grade_level}</div>
                                </div>
                                <div className="col-6">
                                  <small className="text-muted d-block">Price</small>
                                  <div className="fw-bold text-success">${booking.package_price}</div>
                                </div>
                                <div className="col-6">
                                  <small className="text-muted d-block">Hours</small>
                                  <div className="fw-bold">{booking.hours_per_session}h</div>
                                </div>
                                <div className="col-12">
                                  <small className="text-muted d-block">Sessions</small>
                                  <div className="fw-bold">
                                    {booking.sessions_total - booking.sessions_remaining}/{booking.sessions_total} used
                                  </div>
                                </div>
                              </div>

                              {/* Progress Bar */}
                              <div className="mb-3">
                                <div className="progress" style={{ height: '6px' }}>
                                  <div 
                                    className="progress-bar bg-primary" 
                                    role="progressbar" 
                                    style={{ 
                                      width: `${((booking.sessions_total - booking.sessions_remaining) / booking.sessions_total) * 100}%` 
                                    }}
                                  ></div>
                                </div>
                              </div>

                              {/* Badges */}
                              <div className="d-flex flex-wrap gap-2 mb-3">
                                <span className={`badge ${booking.sessions_remaining > 0 ? 'bg-success' : 'bg-secondary'}`}>
                                  {booking.sessions_remaining} sessions remaining
                                </span>
                                {booking.needs_test_prep && (
                                  <span className="badge bg-info">
                                    <i className="fas fa-clipboard-check me-1"></i>
                                    Test Prep
                                  </span>
                                )}
                              </div>

                              {/* Dates Section */}
                              <div className="row g-3 mb-3">
                                <div className="col-12">
                                  <small className="text-muted">
                                    <i className="fas fa-calendar-plus me-1"></i>
                                    <strong>Activated:</strong> {formatDate(booking.activated_at)}
                                  </small>
                                </div>
                                <div className="col-12">
                                  <small className="text-muted">
                                    <i className="fas fa-calendar-times me-1"></i>
                                    <strong>Expires:</strong> 
                                    <span className={isExpired(booking.expires_at) ? 'text-danger ms-1' : isExpiringSoon(booking.expires_at) ? 'text-warning ms-1' : 'ms-1'}>
                                      {formatDate(booking.expires_at)}
                                      {isExpired(booking.expires_at) && <span className="badge bg-danger ms-1 small">EXPIRED</span>}
                                      {isExpiringSoon(booking.expires_at) && !isExpired(booking.expires_at) && <span className="badge bg-warning text-dark ms-1 small">EXPIRING SOON</span>}
                                    </span>
                                  </small>
                                </div>
                              </div>

                              {/* Action Button */}
                              <div className="d-grid">
                                {booking.sessions_remaining > 0 && !isExpired(booking.expires_at) ? (
                                  <Link 
                                    to={all_routes.homeworkGrid} 
                                    className="btn btn-primary btn-sm"
                                  >
                                    <i className="fas fa-calendar-plus me-1"></i>
                                    Book Session
                                  </Link>
                                ) : (
                                  <button className="btn btn-secondary btn-sm" disabled>
                                    <i className="fas fa-ban me-1"></i>
                                    {isExpired(booking.expires_at) ? 'Expired' : 'No Sessions Left'}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeworkMyBookings;