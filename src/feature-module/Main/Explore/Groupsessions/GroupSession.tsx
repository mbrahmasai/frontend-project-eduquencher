import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../../core/common/Breadcrumb/breadcrumb";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import { Slider } from "antd";
import type { SliderSingleProps } from "antd";
import { all_routes } from "../../../router/all_routes";
import apiService from "../../../../services/api/api.service";
import { useAuth } from "../../../../context/AuthContext";
import { format, addMinutes, isTomorrow } from "date-fns";
import { toZonedTime } from "date-fns-tz";

export interface TutorInfo {
  id: string;
  name: string | null;
  photoUrl: string | null;
}

export interface TutorReviews {
  average_rating: number;
  total_reviews: number;
}

export interface Session {
  sessionId: string;
  title: string;
  description: string;
  session_type: string;
  subject: string;
  topic: string;
  scheduled_at: string;
  duration_minutes: number;
  max_participants: number;
  min_participants: number;
  price_per_participant: string;
  difficulty_level: string;
  class_level: string;
  cover_image_url: string;
  prerequisites: string;
  learning_objectives: string[];
  currency: string;
  tutorId: string;
  tutorName: string | null;
  tutorPhotoUrl: string | null;
  booked_participants: number;
  remaining_slots: number;
  current_participants: number;
  available_spots: number;
  is_full: boolean;
  can_book: boolean;
  tutor: TutorInfo;
  tutorReviews: TutorReviews;
}

const GroupSession = () => {
  const [selectedItems, setSelectedItems] = useState(Array(10).fill(false));
  const handleItemClick = (index: number) => {
    setSelectedItems((prevSelectedItems) => {
      const updatedSelectedItems = [...prevSelectedItems];
      updatedSelectedItems[index] = !updatedSelectedItems[index];
      return updatedSelectedItems;
    });
  };

  const [sessions, setSessions] = useState<Session[]>([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, limit: 5 });
  const [subjects, setSubjects] = useState<{ value: string; label: string }[]>([]);
  const [classLevels, setClassLevels] = useState<{ value: string; label: string }[]>([]);

  const [selectedSessionTypes, setSelectedSessionTypes] = useState<string[]>(
    []
  );
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState("Newly Published");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredSessions, setFilteredSessions] = useState<Session[]>([]);

  const { idToken } = useAuth();

  useEffect(() => {
    if (idToken) {
      fetchFilters(idToken);
      fetchSessions(meta.page, idToken);
    }
  }, [meta.page, idToken]);

  useEffect(() => {
    let filtered = [...sessions];

    // Subject filter
    if (selectedSubjects.length > 0 && selectedSubjects[0] !== "") {
      filtered = filtered.filter((course) =>
        selectedSubjects.includes(course.subject)
      );
    }

    // Level filter
    if (selectedLevels.length > 0 && selectedLevels[0] !== "") {
      filtered = filtered.filter((course) =>
        selectedLevels.includes(course.difficulty_level)
      );
    }

    // Search filter
    if (searchTerm.trim() !== "") {
      const lowerSearch = searchTerm.toLowerCase();
      filtered = filtered.filter((course) =>
        course.title.toLowerCase().includes(lowerSearch)
      );
    }

    // Sorting
    switch (sortOption) {
      case "Newly Published":
        filtered.sort((a, b) => {
          const dateA = new Date(a.scheduled_at).getTime();
          const dateB = new Date(b.scheduled_at).getTime();
          return dateB - dateA;
        });
        break;

      case "Trending Courses":
        filtered.sort(
          (a, b) => (b.max_participants ?? 0) - (a.max_participants ?? 0)
        );
        break;

      case "Top Rated":
        filtered.sort(
          (a, b) => (b.tutorReviews?.average_rating ?? 0) - (a.tutorReviews?.average_rating ?? 0)
        );
        break;

      case "Free Courses":
        filtered.sort(
          (a, b) =>
            (parseFloat(a.price_per_participant) || Infinity) -
            (parseFloat(b.price_per_participant) || Infinity)
        );
        break;
    }

    setFilteredSessions(filtered);
  }, [sessions, sortOption, searchTerm, selectedSubjects, selectedLevels]);

  useEffect(() => {
    if (sessions.length > 0) {
      // Unique Subjects
      const uniqueSubjects = Array.from(
        new Set(sessions.map((s) => s.subject))
      ).map((subject) => ({
        value: subject,
        label: subject,
      }));
      setSubjects(uniqueSubjects);

      // Unique Levels
      const uniqueLevels = Array.from(
        new Set(sessions.map((s) => s.difficulty_level))
      )
        .filter(level => !!level) // Remove empty/null
        .map((level) => ({
          value: level,
          label: level.charAt(0).toUpperCase() + level.slice(1), // Capitalize
        }));
      setClassLevels(uniqueLevels);
    }
  }, [sessions]);

  const fetchFilters = async (token: string) => {
    try {
      const res = await apiService.getTutorFilterOptions(token);
      if (res.success && res.filters) {
        console.log("Subjects from API:", res.filters.subjects); // <-- Add this
        setSubjects(res.filters.subjects || []);
        setClassLevels(res.filters.classLevels || []);
      }
    } catch (err) {
      console.error("Failed to fetch filters", err);
    }
  };

  const fetchSessions = async (page: number, token: string) => {
    try {
      const res = await apiService.getGroupSessions(
        { page, limit: meta.limit },
        token
      );
      if (res?.data) {
        console.log("Fetched sessions:", res.data);
        const enrichedSessions: Session[] = await Promise.all(
          res.data.map(async (session: Session) => {
            const tutorId = session.tutor.id;

            const reviewsResult = await apiService.getTutorReviewsById(tutorId, token);

            const tutorReviews =
              reviewsResult?.data?.overall_stats ?? [];

            return {
              ...session,
              tutorReviews,
            };
          })
        );

        setSessions(enrichedSessions);
        setMeta((prev) => ({
          ...prev,
          total: res.meta.total,
        }));
      }
    } catch (err) {
      console.error("Failed to fetch sessions", err);
    }
  };



  const totalPages = Math.ceil(meta.total / meta.limit);

  const { page, limit, total } = meta;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const formatScheduleTimeLocal = (scheduled_at: string, duration: number) => {
    const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const startUTC = new Date(scheduled_at);
    const startLocal = toZonedTime(startUTC, userTimeZone);
    const endLocal = addMinutes(startLocal, duration);

    const dateLabel = isTomorrow(startLocal)
      ? "Tomorrow"
      : format(startLocal, "EEE, MMM d");

    const timeRange = `${format(startLocal, "p")} - ${format(endLocal, "p")}`;

    return `${dateLabel}, ${timeRange}`;
  };

  const toggleFilter = (
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((item) => item !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const clearFilters = () => {
    setSelectedSessionTypes([]);
    setSelectedSubjects([]);
    setSelectedLevels([]);
  };

  return (
    <>
      <Breadcrumb title="Group Session" />
      <>
        {/* Group Session */}
        <section className="course-content course-list-content">
          <div className="container">
            {/* Sessions List */}
            <div className="row">
              <div className="col-12">
                <div className="row mb-4">
                  <div className="col-12">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                      <div className="d-flex flex-wrap align-items-center gap-2">
                        {/* Subject Dropdown as select */}
                        <div style={{ minWidth: 180 }}>
                          <select
                            className="form-select"
                            value={selectedSubjects[0] || ""}
                            onChange={e => setSelectedSubjects(e.target.value ? [e.target.value] : [])}
                          >
                            <option value="">Select Subject</option>
                            {subjects.map(subject => (
                              <option key={subject.value} value={subject.value}>
                                {subject.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Level Dropdown as select */}
                        <div style={{ minWidth: 180 }}>
                          <select
                            className="form-select"
                            value={selectedLevels[0] || ""}
                            onChange={e => setSelectedLevels(e.target.value ? [e.target.value] : [])}
                          >
                            <option value="">Select Level</option>
                            {classLevels.map(level => (
                              <option key={level.value} value={level.value}>
                                {level.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Sort Dropdown */}
                        <select
                          className="form-select"
                          style={{ width: 180, minWidth: 120 }}
                          value={sortOption}
                          onChange={e => setSortOption(e.target.value)}
                        >
                          <option>Newly Published</option>
                          <option>Trending Courses</option>
                          <option>Top Rated</option>
                          <option>Free Courses</option>
                        </select>

                        {/* Search */}
                        <div className="input-group" style={{ maxWidth: 250 }}>
                          <span className="input-group-text bg-white border-end-0">
                            <i className="isax isax-search-normal-1" />
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                      </div>

                      {/* Right Side - Clear Filters */}
                      <button
                        type="button"
                        className="btn btn-link text-danger text-nowrap p-0"
                        onClick={clearFilters}
                      >
                        Clear Filters
                      </button>
                    </div>
                  </div>
                </div>


                {/* ----------------------------------------------------------------------- */}

                {/* Sessions grid (your existing code for session cards and pagination) */}
                <div className="row">
                  {filteredSessions.map((session: any, index) => (
                    <div className="col-xl-6 col-md-6 mb-4">
                      <div className="h-100 d-flex flex-column course-item-two course-item mx-0">
                        <div className="course-img">
                          <Link
                            to={{
                              pathname: all_routes.sessionDetails,
                            }}
                            state={{ session: session as Session }}
                          >
                            <ImageWithBasePath
                              src="assets/img/course/course-01.jpg"
                              alt="img"
                              className="img-fluid"
                            />
                          </Link>
                          <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-3">
                            <div className="badge text-bg-danger">
                              15% off
                            </div>
                            <Link to="#" className="fav-icon ms-auto">
                              <i className="isax isax-heart" />
                            </Link>
                          </div>
                        </div>
                        <div
                          className="d-flex flex-column course-content"
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            flexGrow: 1,
                          }}
                        >
                          <div className="d-flex justify-content-between mb-2">
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.instructorDetails}
                                className="avatar avatar-sm"
                              >
                                <img
                                  src={session.tutorProfile?.photo_url || ""}
                                  alt="img"
                                  className="img-fluid avatar avatar-sm rounded-circle"
                                />
                              </Link>
                              <div className="d-flex flex-column ms-2">
                                <div className="ms-2">
                                  <Link
                                    to={all_routes.instructorDetails}
                                    className="link-default fs-14"
                                  >
                                    {session.tutorProfile?.display_name || session.tutorProfile?.email || "Instructor"}
                                  </Link>
                                </div>
                                <div className="badge badge-light rounded-pill bg-light d-inline-flex align-items-center fs-13 fw-medium mb-0">
                                  {session.subject}
                                </div>
                              </div>
                            </div>
                          </div>
                          <h6 className="title mb-2">
                            <Link
                              to={{
                                pathname: all_routes.sessionDetails,
                              }}
                              state={{ session: session as Session }}
                            >
                              {session.title || "Course Title"}
                            </Link>
                          </h6>
                          <div className="wrap-text d-flex align-items-center mb-2"
                            style={{ whiteSpace: "normal", wordBreak: "break-word", overflowWrap: "anywhere" }}>
                            <span className="d-flex align-items-center">
                              <i className="fa-solid fa-star text-warning me-2" />
                              {session.tutorReviews?.average_rating || 0} ({session.tutorReviews?.total_reviews || 0}{" "}
                              Reviews)
                            </span>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF4667", margin: "0 8px", display: "inline-block" }} />
                            <span className="wrap-text d-flex align-items-center">
                              {session.difficulty_level}
                            </span>
                          </div>
                          <span
                            className="wrap-text mb-0 d-block"
                            style={{ whiteSpace: "normal", wordBreak: "break-word", overflowWrap: "anywhere" }}
                          >
                            {formatScheduleTimeLocal(session.scheduled_at, session.duration_minutes)}
                          </span>

                          <div className="d-flex align-items-center justify-content-between mt-auto">
                            <h5 className="text-secondary mb-0 flex-shrink-0">
                              ${session.price_per_participant}
                            </h5>
                            <Link
                              to={{
                                pathname: all_routes.sessionDetails,
                              }}
                              state={{ session: session as Session }}
                              className="btn btn-dark btn-sm d-inline-flex align-items-center"
                            >
                              Book Seat
                              <i className="isax isax-arrow-right-3 ms-1" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* /pagination */}
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <p className="pagination-text">Page 1 of 2</p>
                  </div>
                  <div className="col-md-10">
                    <ul className="pagination lms-page justify-content-center justify-content-md-end mt-2 mt-md-0">
                      <li
                        className={`page-item prev ${meta.page === 1 ? "disabled" : ""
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
                          className={`page-item ${meta.page === i + 1 ? "active" : ""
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
                        className={`page-item next ${meta.page === totalPages ? "disabled" : ""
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
              </div>
            </div>
          </div>
        </section>
        {/* /Course */}
      </>
    </>
  );
};

export default GroupSession;
