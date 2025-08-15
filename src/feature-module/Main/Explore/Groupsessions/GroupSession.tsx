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
      filtered.sort((a, b) => (b.tutorReviews?.average_rating ?? 0) - (a.tutorReviews?.average_rating ?? 0));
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
}, [sessions, sortOption, searchTerm]);


  const fetchFilters = async (token: string) => {
  try {
    const res = await apiService.getTutorFilterOptions(token);
    if (res.success && res.filters) {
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
            <div className="row align-items-baseline">
              <div className="col-lg-3 theiaStickySidebar">
                <div className="filter-clear">
                  <div className="clear-filter mb-4 pb-lg-2 d-flex align-items-center justify-content-between">
                    <h5>
                      <i className="feather-filter me-2" />
                      Filters
                    </h5>
                    <button
                      type="button"
                      className="clear-text btn btn-link p-0"
                      onClick={clearFilters}
                    >
                      Clear
                    </button>
                  </div>
                  <div className="accordion accordion-customicon1 accordions-items-seperate">
                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="headingcustomicon1One"
                      >
                        <Link
                          to="#"
                          className="accordion-button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapsecustomicon1One"
                          aria-expanded="false"
                          aria-controls="collapsecustomicon1One"
                        >
                          Subject <i className="fa-solid fa-chevron-down" />
                        </Link>
                      </h2>
                      <div
                        id="collapsecustomicon1One"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingcustomicon1One"
                        data-bs-parent="#accordioncustomicon1Example"
                      >
                        <div className="accordion-body">
                          {subjects.map((subject, index) => (
                            <div key={index}>
                              <label
                                className={`custom_check ${index === subjects.length - 1 ? "mb-0" : ""}`}
                                key={subject.value}
                              >
                                <input
                                  type="checkbox"
                                  checked={selectedSubjects.includes(subject.value)}
                                  onChange={() =>
                                    toggleFilter(
                                      subject.value,
                                      selectedSubjects,
                                      setSelectedSubjects
                                    )
                                  }
                                />
                                <span className="checkmark" />
                                {subject.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="headingcustomicon1Five"
                      >
                        <Link
                          to="#"
                          className="accordion-button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapsecustomicon1Five"
                          aria-expanded="false"
                          aria-controls="collapsecustomicon1Five"
                        >
                          Level
                          <i className="fa-solid fa-chevron-down" />
                        </Link>
                      </h2>
                      <div
                        id="collapsecustomicon1Five"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingcustomicon1Five"
                        data-bs-parent="#accordioncustomicon1Example"
                      >
                        <div className="accordion-body">
                          {classLevels.map((level, index) => (
                            <div key={index}>
                              <label className="custom_check custom_one" key={level.value}>
                                <input
                                  type="checkbox"
                                  checked={selectedLevels.includes(level.value)}
                                  onChange={() =>
                                    toggleFilter(level.value, selectedLevels, setSelectedLevels)
                                  }
                                />
                                <span className="checkmark" /> {level.label}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-9">
                {/* Filter */}
                <div className="showing-list mb-4">
                  <div className="row align-items-center">
                    <div className="col-lg-4">
                      <div className="show-result text-center text-lg-start">
                        <h6 className="fw-medium">
                          Showing {start}-{end} of {total} results
                        </h6>
                      </div>
                    </div>
                    <div className="col-lg-8">
                      <div className="show-filter add-course-info">
                        <form action="#">
                          <div className="d-sm-flex justify-content-center justify-content-lg-end mb-1 mb-lg-0">
                            <div className="mb-3">
                              <select
                                className="form-select"
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                              >
                                <option>Newly Published</option>
                                <option>Trending Courses</option>
                                <option>Top Rated</option>
                                <option>Free Courses</option>
                              </select>
                            </div>
                            <div className="search-group mb-3">
                              <i className="isax isax-search-normal-1" />
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                              />
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Filter */}
                {(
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
                )}
                {/* /pagination */}
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <p className="pagination-text">Page 1 of 2</p>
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
