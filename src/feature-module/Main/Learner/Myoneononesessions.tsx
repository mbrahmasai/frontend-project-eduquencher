import React, { useEffect, useState } from 'react';
import { format as dateFnsFormat } from 'date-fns';
import ImageWithBasePath from '../../../core/common/imageWithBasePath';
import { apiService } from '../../../services/api/api.service';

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
  title: string;
  start: string;
  status: string;
  payment_status: string;
  session_format: string;
  participant?: Participant;
  session_details?: SessionDetails;
}

const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'completed', label: 'Completed' },
  { value: 'past', label: 'Past' },
];
const FORMAT_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'one_on_one', label: 'One-on-One' },
  { value: 'group', label: 'Group' },
];

const Myoneononesessions: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [format, setFormat] = useState('one_on_one');
  const [startDate, setStartDate] = useState('2025-08-01');
  const [endDate, setEndDate] = useState('2025-08-31');

  useEffect(() => {
    const fetchSessions = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('accessToken') || '';
        const url = `/user/booking/calendar/events?start_date=${startDate}&end_date=${endDate}`;
        const response = await apiService.request(url, {}, token);
        setSessions((response.data?.events || []) as Session[]);
      } catch (err) {
        setError('Failed to fetch sessions');
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, [startDate, endDate]);

  const filteredSessions = sessions.filter((s) => {
    return (
      (format ? s.session_format === format : true) &&
      (status ? s.status === status : true)
    );
  });

  return (
    <section className="course-content course-list-content">
      <div className="container">
        <div className="row align-items-baseline">
          <div className="col-lg-3 theiaStickySidebar">
            <div className="filter-clear">
              <div className="clear-filter mb-4 pb-lg-2 d-flex align-items-center justify-content-between">
                <h5>
                  <i className="feather-filter me-2" /> Filters
                </h5>
                <button type="button" className="clear-text btn btn-link p-0" onClick={() => { setStatus(''); setFormat('one_on_one'); setStartDate('2025-08-01'); setEndDate('2025-08-31'); }}>Clear</button>
              </div>
              <div className="accordion accordion-customicon1 accordions-items-seperate">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingStatus">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseStatus" aria-expanded="true" aria-controls="collapseStatus">Status <i className="fa-solid fa-chevron-down" /></button>
                  </h2>
                  <div id="collapseStatus" className="accordion-collapse collapse show" aria-labelledby="headingStatus">
                    <div className="accordion-body">
                      {STATUS_OPTIONS.map(opt => (
                        <label className="custom_check" key={opt.value}>
                          <input type="radio" checked={status === opt.value} onChange={() => setStatus(opt.value)} />
                          <span className="checkmark" /> {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFormat">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFormat" aria-expanded="true" aria-controls="collapseFormat">Format <i className="fa-solid fa-chevron-down" /></button>
                  </h2>
                  <div id="collapseFormat" className="accordion-collapse collapse show" aria-labelledby="headingFormat">
                    <div className="accordion-body">
                      {FORMAT_OPTIONS.map(opt => (
                        <label className="custom_check" key={opt.value}>
                          <input type="radio" checked={format === opt.value} onChange={() => setFormat(opt.value)} />
                          <span className="checkmark" /> {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingDate">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseDate" aria-expanded="true" aria-controls="collapseDate">Date Range <i className="fa-solid fa-chevron-down" /></button>
                  </h2>
                  <div id="collapseDate" className="accordion-collapse collapse show" aria-labelledby="headingDate">
                    <div className="accordion-body">
                      <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="form-control mb-2" />
                      <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="form-control" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-9">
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
                          <h5 className="mb-1 fw-bold">{session.title}</h5>
                          <span className="badge bg-info text-dark fs-12">{session.session_details?.subject}</span>
                        </div>
                      </div>
                      <div className="mb-2">
                        <span className="d-inline-flex align-items-center me-3">
                          <i className="isax isax-calendar-add5 text-primary me-1" />
                          {dateFnsFormat(new Date(session.start), 'dd MMM yyyy, hh:mm a')}
                        </span>
                        <span className="d-inline-flex align-items-center">
                          <i className="isax isax-clock text-secondary me-1" />
                          {session.session_details?.duration_minutes} min
                        </span>
                      </div>
                      <div className="mb-2">
                        <span className="badge bg-success me-2">{session.status}</span>
                        <span className="badge bg-warning text-dark">{session.payment_status}</span>
                      </div>
                      <div className="mb-2">
                        <span className="fw-medium">Amount: </span>
                        <span>{session.session_details?.currency} {session.session_details?.total_amount}</span>
                      </div>
                      {session.session_details?.zoom_join_url && (
                        <a href={session.session_details.zoom_join_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm mt-2">Join Session</a>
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

export default Myoneononesessions;