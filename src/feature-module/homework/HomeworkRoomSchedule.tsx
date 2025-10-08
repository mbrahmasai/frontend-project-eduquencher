import React, { useEffect, useMemo, useState } from "react";

// =========================
// TypeScript type definitions
// =========================
export type Weekday = "Mon" | "Tue" | "Wed" | "Thu" | "Fri";
export type SubjectDomain = "math" | "english" | "science";

export interface Tutor {
  id: string;
  name: string;
  domain: SubjectDomain;
  maxRoomTypes: number; // <= 2
}

export interface Room {
  id: string;
  name: string; // e.g., "Math – Algebra"
  domain: SubjectDomain;
  tutorId: string; // primary tutor responsible for this room type
  weekdaysAvailable: Weekday[]; // computed from schedule
}

export interface DailySession {
  day: Weekday;
  roomId: string;
  tutorId: string; // the tutor teaching that day for that room
}

// =========================
// Mock API (replace with real fetch later)
// =========================
async function fetchRoomsAndSchedule(): Promise<{
  tutors: Tutor[];
  rooms: Room[];
  schedule: DailySession[];
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const tutors: Tutor[] = [
        { id: "t_math_1", name: "Emily Chen", domain: "math", maxRoomTypes: 2 },
        { id: "t_math_2", name: "Marcus Allen", domain: "math", maxRoomTypes: 2 },
        { id: "t_eng_1", name: "Sofia Ramirez", domain: "english", maxRoomTypes: 2 },
        { id: "t_sci_1", name: "Daniel Okoye", domain: "science", maxRoomTypes: 2 },
      ];

      const baseRooms: Omit<Room, "weekdaysAvailable">[] = [
        { id: "r_alg", name: "Math – Algebra", domain: "math", tutorId: "t_math_1" },
        { id: "r_cal", name: "Math – Calculus", domain: "math", tutorId: "t_math_2" },
        { id: "r_eng", name: "English", domain: "english", tutorId: "t_eng_1" },
        { id: "r_chem", name: "Science – Chemistry", domain: "science", tutorId: "t_sci_1" },
        { id: "r_sat_eng", name: "SAT English", domain: "english", tutorId: "t_eng_1" },
        { id: "r_sat_math", name: "SAT Math", domain: "math", tutorId: "t_math_1" },
      ];

      const days: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];
      const schedule: DailySession[] = [];

      days.forEach((day, idx) => {
        // Emily (Math) alternates: Algebra ↔ SAT Math
        const emilyRoomId = idx % 2 === 0 ? "r_alg" : "r_sat_math";
        schedule.push({ day, roomId: emilyRoomId, tutorId: "t_math_1" });

        // Marcus (Math) teaches Calculus daily
        schedule.push({ day, roomId: "r_cal", tutorId: "t_math_2" });

        // Sofia (English) alternates: English ↔ SAT English
        const sofiaRoomId = idx % 2 === 0 ? "r_eng" : "r_sat_eng";
        schedule.push({ day, roomId: sofiaRoomId, tutorId: "t_eng_1" });

        // Daniel (Science) teaches Chemistry daily
        schedule.push({ day, roomId: "r_chem", tutorId: "t_sci_1" });
      });

      const weekdaysByRoom = new Map<string, Weekday[]>();
      schedule.forEach((s) => {
        const arr = weekdaysByRoom.get(s.roomId) || [];
        if (!arr.includes(s.day)) arr.push(s.day);
        weekdaysByRoom.set(s.roomId, arr);
      });

      const rooms: Room[] = baseRooms.map((r) => ({
        ...r,
        weekdaysAvailable: weekdaysByRoom.get(r.id) || [],
      }));

      resolve({ tutors, rooms, schedule });
    }, 300);
  });
}

// =========================
// Helpers
// =========================
export const dayOrder: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

function groupScheduleByDay(schedule: DailySession[]): Map<Weekday, DailySession[]> {
  const map = new Map<Weekday, DailySession[]>();
  dayOrder.forEach((d) => map.set(d, []));
  schedule.forEach((s) => {
    map.get(s.day)!.push(s);
  });
  return map;
}

function groupByRoomName(daySessions: DailySession[], roomById: Record<string, Room>) {
  const groups = new Map<string, DailySession[]>();
  daySessions.forEach((s) => {
    const room = roomById[s.roomId];
    const key = room?.name || s.roomId;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(s);
  });
  return groups;
}

// =========================
// UI Components (Bootstrap 5 only)
// =========================
function TutorsScroller({ tutors }: { tutors: Tutor[] }) {
  // Horizontal scroll container with flex-nowrap
  return (
    <div className="overflow-auto">
      <div className="d-flex flex-nowrap gap-2 pb-2">
        {tutors.map((t) => (
          <div className="card flex-shrink-0" key={t.id}>
            <div className="card-body py-2">
              <div className="fw-semibold">{t.name}</div>
              <div className="text-muted text-capitalize small">{t.domain}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarGrid({ rooms, tutors, schedule }: { rooms: Room[]; tutors: Tutor[]; schedule: DailySession[] }) {
  const byDay = useMemo(() => groupScheduleByDay(schedule), [schedule]);
  const roomById = useMemo(() => Object.fromEntries(rooms.map((r) => [r.id, r])) as Record<string, Room>, [rooms]);
  const tutorById = useMemo(() => Object.fromEntries(tutors.map((t) => [t.id, t])) as Record<string, Tutor>, [tutors]);

  return (
    <div className="row g-3">
      {dayOrder.map((day) => {
        const sessions = byDay.get(day) || [];
        const groups = groupByRoomName(sessions, roomById);
        // Avoid iterator spread to support lower TS targets
        const groupEntries: [string, DailySession[]][] = [];
        groups.forEach((value, key) => groupEntries.push([key, value]));
        const accId = `acc-${day}`;
        let idx = 0;
        return (
          <div className="col-12 col-md" key={day}>
            <div className="card h-100">
              <div className="card-header d-flex justify-content-between align-items-center">
                <span className="h6 mb-0">{day}</span>
                <span className="text-muted small">{sessions.length} rooms</span>
              </div>

              <div className="accordion accordion-flush" id={accId}>
                {groupEntries.map(([roomName, items]) => {
                  const thisId = `${accId}-item-${idx++}`;
                  return (
                    <div className="accordion-item" key={thisId}>
                      <h2 className="accordion-header" id={`${thisId}-hdr`}>
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#${thisId}-col`}
                          aria-expanded="false"
                          aria-controls={`${thisId}-col`}
                        >
                          {roomName}
                        </button>
                      </h2>
                      <div
                        id={`${thisId}-col`}
                        className="accordion-collapse collapse"
                        aria-labelledby={`${thisId}-hdr`}
                        data-bs-parent={`#${accId}`}
                      >
                        <div className="accordion-body p-0">
                          <ul className="list-group list-group-flush">
                            {items.map((slot: DailySession) => {
                              const room = roomById[slot.roomId];
                              const tutor = tutorById[slot.tutorId];
                              return (
                                <li className="list-group-item" key={`${slot.day}-${slot.roomId}-${slot.tutorId}`}>
                                  <div className="small text-uppercase text-muted mb-1">{room.domain}</div>
                                  <div className="fw-semibold">{room.name}</div>
                                  <div className="text-muted small">Tutor: {tutor.name}</div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RoomsList({ rooms, tutors }: { rooms: Room[]; tutors: Tutor[] }) {
  const tutorById = useMemo(() => Object.fromEntries(tutors.map((t) => [t.id, t])) as Record<string, Tutor>, [tutors]);
  return (
    <div className="card">
      <div className="card-header">
        <div className="h6 mb-0">Rooms</div>
      </div>
      <div className="vh-50 overflow-auto">{/* vertical scroll area */}
        <ul className="list-group list-group-flush">
          {rooms.map((r) => (
            <li className="list-group-item" key={r.id}>
              <div className="small text-uppercase text-muted mb-1">{r.domain}</div>
              <div className="fw-semibold">{r.name}</div>
              <div className="text-muted small mb-1">Tutor: {tutorById[r.tutorId]?.name}</div>
              <div className="small"><span className="text-muted">Weekdays: </span>{(r.weekdaysAvailable || []).join(", ") || "—"}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// =========================
// Main Page Component
// =========================
export default function HomeworkRoomsSchedule(): React.ReactElement {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [schedule, setSchedule] = useState<DailySession[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setError(null);
        setLoading(true);
        const data = await fetchRoomsAndSchedule();
        if (mounted) {
          setRooms(data.rooms);
          setTutors(data.tutors);
          setSchedule(data.schedule);
        }
      } catch (e: any) {
        setError(e?.message || "Failed to load schedule");
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="container py-4">
      <div className="position-relative mb-3">
        <h1 className="h2 mb-1 text-center">Homework Rooms — Weekly Schedule</h1>
          <button
          type="button"
          className="btn btn-outline-secondary position-absolute end-0 top-50 translate-middle-y"
          onClick={() => {
          setLoading(true);
          fetchRoomsAndSchedule().then((d) => {
          setRooms(d.rooms);
          setTutors(d.tutors);
          setSchedule(d.schedule);
          setLoading(false);
          });
          }}>
          Refresh
          </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
      )}

      {loading ? (
        <div className="card">
          <div className="card-body text-center">Loading schedule…</div>
        </div>
      ) : (
        <div className="vstack gap-3">
          <TutorsScroller tutors={tutors} />
          <CalendarGrid rooms={rooms} tutors={tutors} schedule={schedule} />
          <RoomsList rooms={rooms} tutors={tutors} />
        </div>
      )}
    </div>
  );
}
