import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
// import format from 'date-fns/format';
import { format } from 'date-fns/format';
import { parse } from 'date-fns/parse';
import { startOfWeek } from 'date-fns/startOfWeek';
import { getDay } from 'date-fns/getDay';
import { enUS } from 'date-fns/locale/en-US';
// @ts-ignore
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useAuth } from '../../../context/AuthContext';
import apiService from '../../../services/api/api.service';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});


function Calender() {
  const navigate = useNavigate();
  const { idToken } = useAuth();
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState('month');

  
  function getRange(date: Date, view: string) {
    const d = new Date(date);
    if (view === 'week') {
      const diffToMonday = (d.getDay() + 6) % 7;
      const start = new Date(d);
      start.setDate(d.getDate() - diffToMonday);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      return { start, end };
    }
   
    const start = new Date(d.getFullYear(), d.getMonth(), 1);
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);
    return { start, end };
  }

  
  useEffect(() => {
    async function fetchEvents() {
      const { start, end } = getRange(date, view);
      const start_date = start.toISOString().split('T')[0];
      const end_date = end.toISOString().split('T')[0];
      try {
        const response = await apiService.getCalendarEvents({ start_date, end_date, view }, idToken || '');
        const apiEvents = response?.data?.events || [];
  const mapped = apiEvents.map((ev: any) => ({
          id: ev.id,
          title: ev.title || ev.session_title || ev.session_details?.session_title || ev.booking?.session_title || 'Untitled',
          start: ev.start ? new Date(ev.start) : (ev.session_details?.scheduled_at ? new Date(ev.session_details.scheduled_at) : (ev.booking?.scheduled_at ? new Date(ev.booking.scheduled_at) : null)),
          end: ev.end ? new Date(ev.end) : (ev.session_details?.scheduled_at && ev.session_details?.duration_minutes ? new Date(new Date(ev.session_details.scheduled_at).getTime() + (ev.session_details.duration_minutes || 60) * 60000) : (ev.booking?.scheduled_at && ev.booking?.duration_minutes ? new Date(new Date(ev.booking.scheduled_at).getTime() + (ev.booking.duration_minutes || 60) * 60000) : null)),
          allDay: false,
  })).filter((ev: any) => ev.start && ev.end && ev.title);
        if (view === 'day') {
          const dayStart = new Date(date);
          dayStart.setHours(0, 0, 0, 0);
          const dayEnd = new Date(date);
          dayEnd.setHours(23, 59, 59, 999);
          setEvents(mapped.filter((ev: any) => ev.start <= dayEnd && ev.end >= dayStart));
        } else {
          setEvents(mapped);
        }
      } catch {
        setEvents([]);
      }
    }
    fetchEvents();
  }, [date, view, idToken]);


  const handleSelectSlot = (slotInfo: any) => {
    if (view === 'month') {
      setView('day');
      setDate(slotInfo.start);
    }
  };
  const handleNavigate = setDate;
  const handleMonthChange = (e: any) => {
    const [year, month] = e.target.value.split('-').map(Number);
    setDate(new Date(year, month - 1, 1));
  };
  const monthValue = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

  const EventComponent = ({ event }: { event: any }) => (
    <div
      style={{
        background: '#1976d2',
        color: '#fff',
        textDecoration: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: '100%',
        borderRadius: 4,
        padding: '2px 6px',
        fontWeight: 500,
        overflow: 'hidden',
        whiteSpace: 'pre-line',
        wordBreak: 'break-word',
        textAlign: 'center',
        boxSizing: 'border-box',
      }}
      title={event.title}
      onClick={e => {
        e.stopPropagation();
        navigate(`/event/${event.id}`);
      }}
    >
      {event.title}
    </div>
  );

  return (
    <div style={{ height: '100vh', padding: '24px', background: '#fff' }}>
      <h2 style={{ marginBottom: 24 }}>Meetings Calendar</h2>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
        <label htmlFor="month-select" style={{ fontWeight: 500 }}>Select Month:</label>
        <input
          id="month-select"
          type="month"
          value={monthValue}
          onChange={handleMonthChange}
          style={{ fontSize: 16, padding: '4px 8px' }}
        />
      </div>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '80vh' }}
        popup
        views={['month', 'week', 'day']}
        view={view}
        onView={setView}
        date={date}
        onNavigate={handleNavigate}
        selectable
        onSelectSlot={handleSelectSlot}
        step={30}
        timeslots={2}
        min={new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0)}
        max={new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59)}
        showMultiDayTimes
        components={{ event: EventComponent }}
        eventPropGetter={() => ({
          style: {
            background: 'transparent',
            color: '#1976d2',
            fontWeight: 500,
            textDecoration: 'none',
            whiteSpace: 'normal',
            overflow: 'visible',
            wordBreak: 'break-word',
            zIndex: 2,
          }
        })}
      />
    </div>
  );
}

export default Calender;
