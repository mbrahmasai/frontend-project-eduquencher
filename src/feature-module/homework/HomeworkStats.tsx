import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext"; // Add this import
import { apiService } from "../../services/api/api.service";

interface HomeworkStats {
  total_sessions: number;
  attended_sessions: number;
  missed_sessions: number;
  avg_rating: number | null;
  total_hours: number;
  active_bookings: number;
  sessions_remaining: number;
}

interface HomeworkStatsResponse {
  success: boolean;
  stats: HomeworkStats;
}

const HomeworkStatsCard: React.FC = () => {
  const [stats, setStats] = useState<HomeworkStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get authentication token from context
  const { idToken, user } = useAuth();

  useEffect(() => {
    let isMounted = true;

    const fetchHomeworkStats = async () => {
      // Check if user is authenticated
      if (!idToken) {
        if (isMounted) {
          setError('Please log in to view your homework statistics');
          setLoading(false);
        }
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Pass the token to the API call
        const response: HomeworkStatsResponse = await apiService.getHomeworkStats(idToken);
        console.log("📊 API Response:", response);
        
        if (isMounted && response.success) {
          setStats(response.stats);
        } else if (isMounted && !response.success) {
          setError('Failed to load statistics - invalid response');
        }

      } catch (err: any) {
        console.error('Error fetching homework stats:', err);
        if (isMounted) {
          if (err.message?.includes('No token provided')) {
            setError('Authentication required. Please log in again.');
          } else if (err.message?.includes('401') || err.message?.includes('Unauthorized')) {
            setError('Session expired. Please log in again.');
          } else {
            setError('Failed to load homework statistics. Please try again.');
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchHomeworkStats();

    return () => {
      isMounted = false;
    };
  }, [idToken]); // Add accessToken to dependency array

  // Show authentication prompt if user not logged in
  if (!user && !loading) {
    return (
      <div className="alert alert-warning text-center">
        <i className="fas fa-sign-in-alt me-2"></i>
        <strong>Authentication Required</strong>
        <p className="mb-0 mt-2">Please log in to view your homework statistics.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <span className="spinner-border" role="status" aria-hidden="true"></span>
        <span className="ms-2">Loading homework stats...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        <i className="fas fa-exclamation-triangle me-2"></i>
        {error}
        <button 
          className="btn btn-sm btn-outline-danger ms-2"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  if (!stats) {
    return <div className="alert alert-info">No statistics available</div>;
  }

  return (
    <div className="container-fluid">
      <div className="row">              
        {/* Homework Statistics Card */}
        <div className="col-md-12 d-flex">
          <div className="card h-100 w-100 shadow-md border border-secondary rounded" style={{border: '2px'}}>
            <div className="card-header bg-white text-white text-center border-bottom border-secondary" style={{borderBottomWidth: '2px'}}>
              <h6 className="mb-0 fw-bold text-secondary">Homework Statistics</h6>
            </div>
            <div className="card-body p-3 bg-white rounded">
              
              {/* Desktop Layout - Hidden on mobile */}
              <div className="d-none d-md-block ">
                <div className="row g-2">
                  {/* Row 1 */}
                  <div className="col-4">
                    <div className="text-center p-2 bg-secondary  border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Total Sessions</small>
                      <strong className="text-white">{stats.total_sessions}</strong>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-center p-2 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Attended</small>
                      <strong className="text-white">{stats.attended_sessions}</strong>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-center p-2 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Missed</small>
                      <strong className="text-white">{stats.missed_sessions}</strong>
                    </div>
                  </div>
                  {/* Row 2 */}
                  <div className="col-4">
                    <div className="text-center p-2 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Rating</small>
                      <strong className="text-white">{stats.avg_rating !== null ? stats.avg_rating.toFixed(1) : "N/A"}</strong>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-center p-2 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Total Hours</small>
                      <strong className="text-white">{stats.total_hours}</strong>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-center p-2 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Active Bookings</small>
                      <strong className="text-white">{stats.active_bookings}</strong>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="text-center p-2 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold">Sessions Remaining</small>
                      <strong className="text-white">{stats.sessions_remaining}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Layout - Hidden on desktop */}
              <div className="d-md-none">
                <div className="row g-3">
                  {/* Row 1 - 2 columns on mobile */}
                  <div className="col-6">
                    <div className="d-flex flex-column justify-content-between text-center p-3 bg-secondary border-1 border-secondary border-opacity-25 rounded h-100" style={{minHeight: '90px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.75rem', lineHeight: '1.2'}}>Total Sessions</small>
                      <h4 className="text-white mb-0 fw-bold">{stats.total_sessions}</h4>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex flex-column justify-content-between text-center p-3 bg-secondary border-1 border-secondary border-opacity-25 rounded h-100" style={{minHeight: '90px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.75rem', lineHeight: '1.2'}}>Attended</small>
                      <h4 className="text-white mb-0 fw-bold">{stats.attended_sessions}</h4>
                    </div>
                  </div>
                  
                  {/* Row 2 */}
                  <div className="col-6">
                    <div className="d-flex flex-column justify-content-between text-center p-3 bg-secondary border-1 border-secondary border-opacity-25 rounded h-100" style={{minHeight: '90px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.75rem', lineHeight: '1.2'}}>Missed</small>
                      <h4 className="text-white mb-0 fw-bold">{stats.missed_sessions}</h4>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex flex-column justify-content-between text-center p-3 bg-secondary border-1 border-secondary border-opacity-25 rounded h-100" style={{minHeight: '90px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.75rem', lineHeight: '1.2'}}>Rating</small>
                      <h4 className="text-white mb-0 fw-bold">{stats.avg_rating !== null ? stats.avg_rating.toFixed(1) : "N/A"}</h4>
                    </div>
                  </div>
                  
                  {/* Row 3 */}
                  <div className="col-6">
                    <div className="d-flex flex-column justify-content-between text-center p-3 bg-secondary border-1 border-secondary border-opacity-25 rounded h-100" style={{minHeight: '90px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.75rem', lineHeight: '1.2'}}>Total Hours</small>
                      <h4 className="text-white mb-0 fw-bold">{stats.total_hours}</h4>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex flex-column justify-content-between text-center p-3 bg-secondary border-1 border-secondary border-opacity-25 rounded h-100" style={{minHeight: '90px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.75rem', lineHeight: '1.2'}}>Active Bookings</small>
                      <h4 className="text-white mb-0 fw-bold">{stats.active_bookings}</h4>
                    </div>
                  </div>
                  
                  {/* Row 4 - Full width */}
                  <div className="col-12">
                    <div className="d-flex flex-column justify-content-between text-center p-4 bg-secondary border-1 border-secondary border-opacity-25 rounded" style={{minHeight: '100px', borderWidth: '2px'}}>
                      <small className="d-block text-white fw-semibold mb-2" style={{fontSize: '0.8rem', lineHeight: '1.2'}}>Sessions Remaining</small>
                      <h3 className="text-white mb-0 fw-bold">{stats.sessions_remaining}</h3>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeworkStatsCard;