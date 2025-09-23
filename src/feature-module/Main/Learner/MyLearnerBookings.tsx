import React, { useEffect, useState } from 'react';
import { format as dateFnsFormat } from 'date-fns';
import ImageWithBasePath from '../../../core/common/imageWithBasePath';
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';

interface Participant {
  name: string;
  email: string;
  photo: string;
}
interface SessionDetails {
  subject: string;
  duration_minutes: number;
  currency: string;
  total_amount: string;
  zoom_join_url?: string | null;
}
interface Session {
  id: string;
  booking_reference: string;
  session_id: string | null;
  availability_slot_id: string | null;
  participant_id: string;
  tutor_id: string;
  session_type: string;
  subject: string;
  class_level: string;
  scheduled_at: string;
  duration_minutes: number;
  booking_status: string;
  subtotal: string;
  platform_fee: string;
  discount_amount: string;
  credits_used: string;
  total_amount: string;
  currency: string;
  payment_method: string;
  payment_status: string;
  stripe_payment_intent_id: string;
  zoom_meeting_id: string | null;
  zoom_join_url?: string | null;
  meeting_password?: string | null;
  session_topic?: string;
  participant?: Participant;
  // ...other fields as needed
}

const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'completed', label: 'Completed' },
  { value: 'past', label: 'Past' },
];
const FORMAT_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'one_to_one', label: 'One-on-One' },
  { value: 'group', label: 'Group' },
];

const MyLearnerBookings: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [session_type, setSessionType] = useState('');
  const [scheduledAt, setScheduledAt] = useState(''); // single date filter
  const { idToken, activeRole, apiUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSessions = async () => {
      setLoading(true);
      setError('');
      try {
        const token = idToken || '';
        const response = await apiService.getLearnerBookings(token, {
          status,
          session_type,
          scheduled_at: scheduledAt,
        });
        setSessions((response.data || []) as Session[]);
        console.log("Fetched sessions:", response.data);
      } catch (err) {
        setError('Failed to fetch sessions');
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, [status, session_type, scheduledAt, idToken]);

  const filteredSessions = sessions.filter((s) => {
    return (
      (session_type ? s.session_type === session_type : true) &&
      (status ? s.booking_status === status : true) &&
      (scheduledAt ? s.scheduled_at.slice(0, 10) === scheduledAt : true)
    );
  });

  return (
    <section className="course-content course-list-content">
      <div className="container">
        {/* Top Filters Row */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex flex-wrap align-items-center gap-3">
              {/* Status Filter */}
              <div>
                <label className="me-2 fw-medium">Status:</label>
                {STATUS_OPTIONS.map(opt => (
                  <label className="custom_check me-2" key={opt.value}>
                    <input type="radio" checked={status === opt.value} onChange={() => setStatus(opt.value)} />
                    <span className="checkmark" /> {opt.label}
                  </label>
                ))}
              </div>
              {/* Format Filter */}
              <div>
                <label className="me-2 fw-medium">Format:</label>
                {FORMAT_OPTIONS.map(opt => (
                  <label className="custom_check me-2" key={opt.value}>
                    <input type="radio" checked={session_type === opt.value} onChange={() => setSessionType(opt.value)} />
                    <span className="checkmark" /> {opt.label}
                  </label>
                ))}
              </div>
              {/* Date Filter */}
              <div className="d-flex align-items-center">
                <label className="me-2 fw-medium">Date:</label>
                <input type="date" value={scheduledAt} onChange={e => setScheduledAt(e.target.value)} className="form-control" style={{ maxWidth: 150 }} />
              </div>
              <button type="button" className="clear-text btn btn-link p-0 ms-2" onClick={() => { setStatus(''); setSessionType(''); setScheduledAt(''); }}>Clear</button>
            </div>
          </div>
        </div>
        {/* End Top Filters Row */}
        <div className="row align-items-baseline">
          {/* Remove sidebar filter */}
          {/* <div className="col-lg-3 theiaStickySidebar"> ...sidebar code... </div> */}
          <div className="col-12">
            <div className="showing-list mb-4">
              <div className="row align-items-center">
                <div className="col-lg-4">
                  <div className="show-result text-center text-lg-start">
                    <h6 className="fw-medium">{loading ? 'Loading...' : `Showing ${filteredSessions.length} results`}</h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              {error && (
                <div className="col-12 text-center">
                  <p className="text-danger">{error}</p>
                </div>
              )}
              {!loading && filteredSessions.length === 0 && !error && (
                <div className="col-12 text-center">
                  <p>No one-on-one sessions found.</p>
                </div>
              )}
              {filteredSessions.map((session) => (
                <div className="col-xl-4 col-md-6" key={session.id}>
                  <div className="card mb-4">
                    <div className="card-body">
                      <div className="d-flex align-items-center mb-3">
                        <ImageWithBasePath src={session.participant?.photo || './assets/img/avatar/avatar10.jpg'} alt="img" className="avatar avatar-md rounded-circle me-2" />
                        <div>
                          <h5 className="mb-1 fw-bold">{session.session_topic || session.subject}</h5>
                          <span className="badge bg-info text-dark fs-12">{session.subject}</span>
                        </div>
                      </div>
                      <div className="mb-2">
                        <span className="d-inline-flex align-items-center me-3">
                          <i className="isax isax-calendar-add5 text-primary me-1" />
                          {dateFnsFormat(new Date(session.scheduled_at), 'dd MMM yyyy, hh:mm a')}
                        </span>
                        <span className="d-inline-flex align-items-center">
                          <i className="isax isax-clock text-secondary me-1" />
                          {session.duration_minutes} min
                        </span>
                      </div>
                      <div className="mb-2">
                        <span className="badge bg-success me-2">{session.booking_status}</span>
                        <span className="badge bg-warning text-dark">{session.payment_status}</span>
                      </div>
                      <div className="mb-2">
                        <span className="fw-medium">Amount: </span>
                        <span>{session.currency} {session.total_amount}</span>
                      </div>
                          {session.zoom_join_url && (
                            <Button
                              onClick={() => {
                                const params = new URLSearchParams({
                                  sessionName: session.zoom_meeting_id || '',
                                  userName: apiUser?.data.display_name || '',
                                  isHost: (activeRole === 'Tutor' || activeRole === 'instructor') ? '1' : '0',
                                  bookingId: session.id,
                                  tutorId: session.tutor_id,
                                });
                                navigate(`/session?${params.toString()}`);
                              }}
                              className="btn btn-primary btn-sm mt-2"
                            >
                              Join Session
                            </Button>
                          )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyLearnerBookings;