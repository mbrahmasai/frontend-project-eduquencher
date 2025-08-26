import React, { useEffect, useState } from 'react';
import { format as dateFnsFormat } from 'date-fns';
import ImageWithBasePath from '../../../core/common/imageWithBasePath';
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { all_routes } from '../../router/all_routes';

interface TutorSession {
  id: string;
  title: string;
  description: string;
  session_type: string;
  subject: string;
  topic: string;
  scheduled_at: string;
  duration_minutes: number;
  price_per_participant: string;
  currency: string;
  difficulty_level: string;
  class_level: string;
  cover_image_url?: string;
  status: string;
  meeting_id?: string;
  meeting_url?: string;
}

interface Meta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const FORMAT_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'one_to_one', label: 'One-on-One' },
  { value: 'group', label: 'Group' },
];

const MyTutorSessions: React.FC = () => {
  const [sessions, setSessions] = useState<TutorSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sessionType, setSessionType] = useState('');
  const [meta, setMeta] = useState<Meta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const { idToken, apiUser, activeRole } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    interface TutorSessionsParams {
      tutor_id?: string;
      session_type?: string;
      page?: number;
      limit?: number;
    }
    
    const fetchSessions = async () => {
      setLoading(true);
      setError('');
      try {
        const token = idToken || '';
        console.log('Fetching tutor sessions...', { user: apiUser?.data?.id , activeRole});
        const response = await apiService.getTutorSessions(
          { tutor_id: activeRole === 'Tutor' ? apiUser?.data?.id : undefined, session_type: sessionType, page: meta.page, limit: meta.limit } as TutorSessionsParams,
          token
        );

        // expecting API returns { data, meta }
        setSessions((response.data || []) as TutorSession[]);
        console.log('Tutor sessions response:', response);

        if (response.meta) {
          setMeta(response.meta);
        } else {
          // fallback if meta not returned -> calculate from total count header
          setMeta((prev) => ({
            ...prev,
            total: response.total || sessions.length,
            totalPages: Math.ceil((response.total || sessions.length) / prev.limit),
          }));
        }
      } catch (err) {
        setError('Failed to fetch tutor sessions');
      } finally {
        setLoading(false);
      }
    };
    if (idToken) {
      fetchSessions();
    }
  }, [idToken, sessionType, meta.page, meta.limit]);

  const totalPages = Math.ceil(meta.total / meta.limit);

  return (  
      <div className="container py-2 mb-2">
        {/* Heading */}
        <div className="row align-items-center mb-4">
          <div className="col">
            <h2 className="fw-bold">My Tutor Sessions</h2>
          </div>
          <div className="col-auto">
            <button
              className="btn btn-primary rounded-pill bg-secondary"
              style={{ minWidth: 180 }}
              onClick={() => navigate(all_routes.CreateGroupSession)}
            >
              Create Session
            </button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="row mb-4">
          <div className="col-12 d-flex flex-wrap align-items-center gap-3">
            <label className="me-2 fw-medium">Format:</label>
            {FORMAT_OPTIONS.map((opt) => (
              <label className="custom_check me-2" key={opt.value}>
                <input
                  type="radio"
                  checked={sessionType === opt.value}
                  onChange={() => {
                    setSessionType(opt.value);
                    setMeta((prev) => ({ ...prev, page: 1 })); // reset to first page
                  }}
                />
                <span className="checkmark" /> {opt.label}
              </label>
            ))}
            <button
              type="button"
              className="clear-text btn btn-link p-0 ms-2"
              onClick={() => {
                setSessionType('');
                setMeta((prev) => ({ ...prev, page: 1 }));
              }}
            >
              Clear
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="row">
          <div className="col-12">
            {/* Loader */}
            {loading && (
              <div className="d-flex justify-content-center align-items-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}

            {error && <p className="text-danger text-center">{error}</p>}
            {!loading && !error && sessions.length === 0 && (
              <p className="text-center">No tutor sessions found.</p>
            )}

            {/* List view */}
            {!loading && !error && sessions.length > 0 && (
              <>
                <div className="list-group mb-4">
                  {sessions.map((session) => (
                    <div
                      key={session.id}
                      className="list-group-item list-group-item-action mb-3 shadow-sm rounded-3 border"
                    >
                      <div className="d-flex justify-content-center">
                        <ImageWithBasePath
                          src={session.cover_image_url || './assets/img/course-01.jpg'}
                          alt="cover"
                          className="rounded me-3"
                          width={100}
                          height={100}
                        />
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">{session.title}</h5>
                          <p className="text-muted mb-1">{session.description}</p>
                          <div className="d-flex flex-wrap gap-3 small text-secondary mb-2">
                            <span>
                              <i className="isax isax-calendar-add5 me-1" />
                              {dateFnsFormat(new Date(session.scheduled_at), 'dd MMM yyyy, hh:mm a')}
                            </span>
                            <span>
                              <i className="isax isax-clock me-1" />
                              {session.duration_minutes} min
                            </span>
                            <span>
                              <i className="isax isax-book me-1" />
                              {session.subject} - {session.topic}
                            </span>
                          </div>
                          <div className="d-flex flex-wrap gap-2">
                            <span className="badge bg-primary-subtle text-primary">
                              {session.session_type}
                            </span>
                            <span className="badge bg-warning-subtle text-warning">
                              {session.difficulty_level}
                            </span>
                            <span className="badge bg-success-subtle text-success">
                              {session.status}
                            </span>
                          </div>
                          <div className="mt-2 fw-medium">
                            {session.currency} {session.price_per_participant}
                          </div>
                          {session.meeting_url && (
                                                      <Button
                                                        onClick={() => {
                                                          const params = new URLSearchParams({
                                                            sessionName: session.meeting_id || '',
                                                            userName: apiUser?.data.display_name || '',
                                                            isHost: (activeRole === 'Tutor' || activeRole === 'Instructor') ? '1' : '0',
                                                            bookingId: session.id,
                                                            // tutorId: session.tutor_id,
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

                {/* /pagination */}
                <div className="row align-items-center">
                    <div className="col-md-2">
                    <p className="pagination-text">
                        Page {meta.page} of {Math.ceil(meta.total / meta.limit)}
                    </p>
                    </div>
                    <div className="col-md-10">
                    <ul className="pagination lms-page justify-content-center justify-content-md-end mt-2 mt-md-0">
                        <li
                        className={`page-item prev ${
                            meta.page === 1 ? "disabled" : ""
                        }`}
                        >
                        <Link
                            className="page-link"
                            to="#"
                            onClick={() =>
                            setMeta((prev) => ({
                                ...prev,
                                page: prev.page - 1,
                            }))
                            }
                        >
                            <i className="fas fa-angle-left" />
                        </Link>
                        </li>

                        {Array.from({ length: totalPages }).map((_, i) => (
                        <li
                            key={i + 1}
                            className={`page-item ${
                            meta.page === i + 1 ? "active" : ""
                            }`}
                        >
                            <Link
                            className="page-link"
                            to="#"
                            onClick={() =>
                                setMeta((prev) => ({ ...prev, page: i + 1 }))
                            }
                            >
                            {i + 1}
                            </Link>
                        </li>
                        ))}

                        <li
                        className={`page-item next ${
                            meta.page === totalPages ? "disabled" : ""
                        }`}
                        >
                        <Link
                            className="page-link"
                            to="#"
                            onClick={() =>
                            setMeta((prev) => ({
                                ...prev,
                                page: prev.page + 1,
                            }))
                            }
                        >
                            <i className="fas fa-angle-right" />
                        </Link>
                        </li>
                    </ul>
                    
                    </div>
                </div>
                {/* /pagination */}
              </>
            )}
          </div>
        </div>
      </div>
  );
};

export default MyTutorSessions;