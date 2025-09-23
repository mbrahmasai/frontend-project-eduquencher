import React, { useEffect, useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import apiService from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { Button } from 'antd';


// Each function does one specific thing.

function Badge({ label }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '6px 12px',
      borderRadius: 999,
      border: '1px solid #b3d0f7',
      background: 'rgba(52,152,219,0.10)',
      color: '#1761a0',
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: 0.2,
      marginRight: 8,
    }}>
      {label}
    </span>
  );
}

function Row({ label, children, mono }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '160px 1fr',
      gap: 16,
      alignItems: 'start',
      padding: '10px 0',
      borderBottom: '1px dashed #e9ecef'
    }}>
      <div style={{ color: '#6c757d', fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'inherit' }}>
        {children || <span style={{ color: '#adb5bd' }}>N/A</span>}
      </div>
    </div>
  );
}

function SkeletonLine({ w = '100%' }) {
  return (
    <div style={{
      height: 12,
      width: w,
      background: 'linear-gradient(90deg,#f1f3f5, #e9ecef, #f1f3f5)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.2s infinite',
      borderRadius: 6
    }} />
  );
}

function EventDetails() {
  const { id } = useParams();
  const { idToken } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        const now = new Date();
        const year = now.getFullYear();
        const start_date = `${year - 1}-01-01`;
        const end_date = `${year + 1}-12-31`;
        const response = await apiService.getCalendarEvents({ start_date, end_date }, idToken);
        const events = response?.data?.events || [];
        const mapped = events.map(ev => ({
          ...ev,
          id: ev.id,
          title: ev.title || ev.session_title || ev.session_details?.session_title || ev.booking?.session_title || 'Untitled',
          start: ev.start ? new Date(ev.start) : (ev.session_details?.scheduled_at ? new Date(ev.session_details.scheduled_at) : (ev.booking?.scheduled_at ? new Date(ev.booking.scheduled_at) : null)),
          end: ev.end ? new Date(ev.end) : (ev.session_details?.scheduled_at && ev.session_details?.duration_minutes ? new Date(new Date(ev.session_details.scheduled_at).getTime() + (ev.session_details.duration_minutes || 60) * 60000) : (ev.booking?.scheduled_at && ev.booking?.duration_minutes ? new Date(new Date(ev.booking.scheduled_at).getTime() + (ev.booking.duration_minutes || 60) * 60000) : null)),
        })).filter(ev => ev.start && ev.end && ev.title);

        const found = mapped.find(ev =>
          ev.id === id ||
          ev.booking?.id === id ||
          ev.session_id === id ||
          ev.booking?.session_id === id
        );
        setEvent(found || null);
      } catch (err) {
        setError('Failed to load event details.');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id, idToken]);

  const formatDate = (d) => d ? new Date(d).toLocaleString() : 'N/A';

  const statusTone = (s) => {
    const v = String(s || '').toLowerCase();
    if (['paid', 'confirmed', 'active', 'complete', 'completed', 'success'].some(k => v.includes(k))) return 'success';
    if (['cancel', 'refund', 'failed'].some(k => v.includes(k))) return 'danger';
    if (['pending', 'await', 'hold', 'unpaid'].some(k => v.includes(k))) return 'warn';
    if (['resched', 'info'].some(k => v.includes(k))) return 'info';
    return 'neutral';
  };

  const title = event?.title || event?.session_title || event?.session_details?.session_title || event?.booking?.session_title || 'Untitled';
  const desc = event?.description || event?.session_description || event?.session_details?.session_description || event?.booking?.session_description || 'N/A';

  const topBadges = [
    `Type: ${event?.type || 'N/A'}`,
    `Status: ${event?.status || 'N/A'}`,
    `Booking: ${event?.booking_status || event?.booking?.booking_status || 'N/A'}`,
    `Payment: ${event?.payment_status || event?.booking?.payment_status || 'N/A'}`,
  ];

  if (loading) {
    return (
      <div style={{ maxWidth: 900, margin: '32px auto', padding: '0 16px' }}>
        <style>
          {`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}`}
        </style>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, border: '1px solid #e9ecef', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }} />
          <div style={{ flex: 1 }}>
            <SkeletonLine w="40%" />
            <div style={{ height: 8 }} />
            <SkeletonLine w="25%" />
          </div>
        </div>
        <div style={{ border: '1px solid #e9ecef', borderRadius: 12, padding: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.04)' }}>
          <SkeletonLine />
          <div style={{ height: 12 }} />
          <SkeletonLine w="80%" />
          <div style={{ height: 12 }} />
          <SkeletonLine w="60%" />
        </div>
      </div>
    );
  }

  if (error) return <div style={{ padding: 32, color: '#b02a37', fontWeight: 600 }}>{error}</div>;
  if (!event) return <div style={{ padding: 32 }}>Event not found.</div>;

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: '0 16px' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12
      }}>
        <div style={{ minWidth: 240 }}>
          <h2 style={{
            margin: 0,
            lineHeight: 1.2,
            fontSize: 28,
            letterSpacing: -0.2
          }}>
            {title}
          </h2>
          <div style={{ marginTop: 6, color: '#6c757d' }}>
            <span role="img" aria-label="calendar">🗓️</span> {formatDate(event.start)} — {formatDate(event.end)}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {topBadges.map((label, i) => <Badge key={i} label={label} />)}
        </div>
      </div>


      <div style={{
        border: '1px solid #e9ecef',
        borderRadius: 16,
        boxShadow: '0 6px 20px rgba(0,0,0,0.05)',
        padding: 20
      }}>

        <div style={{ marginBottom: 8 }}>
          <Row label="Description">
            {desc}
          </Row>
        </div>


        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16,
          margin: '8px 0 18px'
        }}>
          <div style={{ border: '1px dashed #e9ecef', borderRadius: 12, padding: 14 }}>
            <div style={{ color: '#6c757d', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Start</div>
            <div style={{ fontWeight: 600 }}>{formatDate(event.start)}</div>
          </div>
          <div style={{ border: '1px dashed #e9ecef', borderRadius: 12, padding: 14 }}>
            <div style={{ color: '#6c757d', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>End</div>
            <div style={{ fontWeight: 600 }}>{formatDate(event.end)}</div>
          </div>
        </div>


        <h3 style={{ marginTop: 8, marginBottom: 6 }}>Tutor</h3>
        <div style={{ border: '1px solid #f1f3f5', borderRadius: 12, padding: 16 }}>
          <Row label="Name">{event.tutor?.name || event.booking?.tutor_name || 'N/A'}</Row>
          <Row label="Email" mono>{event.tutor?.email || event.booking?.tutor_email || 'N/A'}</Row>
          <Row label="Title">{event.tutor?.title || event.booking?.tutor_title || 'N/A'}</Row>
        </div>


        <h3 style={{ marginTop: 20, marginBottom: 6 }}>Session Details</h3>
        <div style={{ border: '1px solid #f1f3f5', borderRadius: 12, padding: 16 }}>
          <Row label="Booking Ref" mono>{event.session_details?.booking_reference || event.booking?.booking_reference || 'N/A'}</Row>
          <Row label="Subject">{event.session_details?.subject || event.booking?.subject || 'N/A'}</Row>
          <Row label="Duration (min)">{event.session_details?.duration_minutes || event.booking?.duration_minutes || 'N/A'}</Row>
          <Row label="Confirmation" mono>{event.session_details?.confirmation_code || event.booking?.confirmation_code || 'N/A'}</Row>
          <Row label="Join Link">
            {event.session_details?.zoom_join_url || event.booking?.zoom_join_url ? (
              <a
                href={event.session_details?.zoom_join_url || event.booking?.zoom_join_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', fontWeight: 700, borderBottom: '2px solid #0d6efd' }}
              >
                Join via Zoom ↗
              </a>
            ) : 'N/A'}
          </Row>
          <Button type="primary" style={{ marginTop: 12 }}>
            JOIN MEETING
          </Button>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
