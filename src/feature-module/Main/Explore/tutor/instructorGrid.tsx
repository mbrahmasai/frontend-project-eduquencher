import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../../core/common/Breadcrumb/breadcrumb";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import { Slider, SliderSingleProps } from "antd";
import { all_routes } from "../../../router/all_routes";
import apiService from "../../../../services/api/api.service";
import { useAuth } from "../../../../context/AuthContext";
import StudentSidebar from "../../../student/common/CommonSidebar";

const InstructorGrid = () => {
  const formatter: NonNullable<SliderSingleProps["tooltip"]>["formatter"] = (
    value
  ) => `$${value}`;
  const { idToken } = useAuth();
  const [selectedItems, setSelectedItems] = useState<boolean[]>([]);
  const [tutors, setTutors] = useState<any[]>([]);
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedRange, setSelectedRange] = useState<[number, number]>([0, 1000]);
  const [meta, setMeta] = useState({ page: 1, limit: 10, total: 0 });
  const params = { page: meta.page, limit: meta.limit };
  const route = all_routes;

  const handleItemClick = (index: number) => {
    setSelectedItems((prevSelectedItems) => {
      const updatedSelectedItems = [...prevSelectedItems];
      updatedSelectedItems[index] = !updatedSelectedItems[index];
      return updatedSelectedItems;
    });
  };

const fetchTutors = async () => {
  try {
    // 1. Get available slots (returns array of slot objects)
    const availableRes = await apiService.getAvailableTutors();
    const availableSlots = Array.isArray(availableRes?.data) ? availableRes.data : [];
    const availableTutorIds = Array.from(new Set(availableSlots.map((slot: { tutorId: string }) => slot.tutorId)));
    console.log('Available Tutor IDs:', availableTutorIds);

    // 2. Get tutor details for each ID individually
    const tutorProfiles: any[] = [];
    for (const tutorId of availableTutorIds) {
      const profileRes = await apiService.getBasicTutorProfile(String(tutorId), idToken || '');
      if (profileRes?.data) {
        // If API returns an array, spread it; else push single object
        if (Array.isArray(profileRes.data)) {
          tutorProfiles.push(...profileRes.data);
        } else {
          tutorProfiles.push(profileRes.data);
        }
      }
    }
  console.log('Tutor Profiles:', tutorProfiles);

  // Filter tutors to only those with available slots and flatten structure
  const tutorsWithAvailability = tutorProfiles
    .filter(t => Array.isArray(t.availability) && t.availability.length > 0)
    .map(t => ({ ...t.profile, availability: t.availability }));
  console.log('Tutors with availability:', tutorsWithAvailability);
  setTutors(tutorsWithAvailability);
  setMeta({ page: 1, limit: 10, total: tutorsWithAvailability.length });
  setSelectedItems(Array(tutorsWithAvailability.length).fill(false));
  } catch (error) {
    console.error('Failed to fetch tutors:', error);
  }
};
  useEffect(() => {
    if (idToken) {
      fetchTutors();
    }
  }, [idToken]);

  return (
    <>
      {/* <Breadcrumb title="Instructor Grid" /> */}
      {/* <StudentSidebar/> */}
      <>
        {/* Instructor */}
        <section className="course-content">
          <div className="container">
            <div className="row align-items-baseline">
              {/* Filter Row: All five fields as dropdowns */}
              <div className="col-lg-12">
                {/* Filter header and Clear link inside component scope */}
                <div className="clear-filter mb-4 pb-lg-2 d-flex align-items-center justify-content-between">
                  <h5>
                    <i className="feather-filter me-2" />
                    Filters
                  </h5>
                  <Link to="#" className="clear-text"
                    onClick={e => {
                      e.preventDefault();
                      setSelectedCategory('');
                      setSelectedInstructor('');
                      setSelectedPrice('');
                      setSelectedLevel('');
                      // Reset range to min/max
                      const rates = tutors.map(t => Number(t.hourly_rate)).filter(r => !isNaN(r));
                      const minRate = rates.length ? Math.min(...rates) : 0;
                      const maxRate = rates.length ? Math.max(...rates) : 1000;
                      setSelectedRange([minRate, maxRate]);
                    }}
                  >
                    Clear
                  </Link>
                </div>
                <div className="d-flex flex-wrap align-items-center mb-4" style={{ gap: '1rem' }}>
                  {/* Categories Dropdown - dynamic from tutors' specialization */}
                  <div style={{ minWidth: 180 }}>
                    <select className="form-select" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
                      <option value="">Select Categories</option>
                      {/* Get unique specializations from all tutors */}
                      {Array.from(new Set(tutors.flatMap(t => t.specialization || []))).map((spec, idx) => (
                        <option key={idx} value={spec}>{spec}</option>
                      ))}
                    </select>
                  </div>
                  {/* Instructors Dropdown - dynamic from tutors' titles */}
                  <div style={{ minWidth: 180 }}>
                    <select className="form-select" value={selectedInstructor} onChange={e => setSelectedInstructor(e.target.value)}>
                      <option value="">Select Instructors</option>
                      {Array.from(new Set(tutors.map(t => t.title))).map((title, idx) => (
                        <option key={idx} value={title}>{title}</option>
                      ))}
                    </select>
                  </div>
                  {/* Price Dropdown - dynamic count from tutors */}
                  <div style={{ minWidth: 140 }}>
                    <select className="form-select" value={selectedPrice} onChange={e => setSelectedPrice(e.target.value)}>
                      <option value="">Select Price</option>
                      {(() => {
                        const freeCount = tutors.filter(t => t.hourly_rate === '0.00' || t.hourly_rate === 0 || t.hourly_rate === '0').length;
                        const paidCount = tutors.filter(t => t.hourly_rate !== '0.00' && t.hourly_rate !== 0 && t.hourly_rate !== '0').length;
                        const totalCount = tutors.length;
                        return [
                          <option key="all" value="all">All ({totalCount})</option>,
                          <option key="free" value="free">Free ({freeCount})</option>,
                          <option key="paid" value="paid">Paid ({paidCount})</option>
                        ];
                      })()}
                    </select>
                  </div>
                  {/* Level Dropdown - dynamic from tutors' experience_years */}
                  <div style={{ minWidth: 140 }}>
                    <select className="form-select" value={selectedLevel} onChange={e => setSelectedLevel(e.target.value)}>
                      <option value="">Select Level</option>
                      {(() => {
                        // Define experience ranges
                        const beginner = tutors.filter(t => Number(t.experience_years) >= 0 && Number(t.experience_years) < 2).length;
                        const intermediate = tutors.filter(t => Number(t.experience_years) >= 2 && Number(t.experience_years) < 5).length;
                        const advanced = tutors.filter(t => Number(t.experience_years) >= 5 && Number(t.experience_years) < 10).length;
                        const expert = tutors.filter(t => Number(t.experience_years) >= 10).length;
                        return [
                          <option key="beginner" value="beginner">Beginner ({beginner})</option>,
                          <option key="intermediate" value="intermediate">Intermediate ({intermediate})</option>,
                          <option key="advanced" value="advanced">Advanced ({advanced})</option>,
                          <option key="expert" value="expert">Expert ({expert})</option>
                        ];
                      })()}
                    </select>
                  </div>
                  {/* Range Slider - bind to hourly_rate from tutors */}
                  <div style={{ minWidth: 180 }}>
                    <label className="mb-1">Select Range</label>
                    {(() => {
                      // Get all numeric hourly rates
                      const rates = tutors.map(t => Number(t.hourly_rate)).filter(r => !isNaN(r));
                      const minRate = rates.length ? Math.min(...rates) : 0;
                      const maxRate = rates.length ? Math.max(...rates) : 1000;
                      return (
                        <Slider
                          range
                          tooltip={{ formatter }}
                          min={minRate}
                          max={maxRate}
                          value={selectedRange}
                          onChange={val => setSelectedRange(val as [number, number])}
                          style={{ width: '140px' }}
                        />
                      );
                    })()}
                  </div>
                </div>
                {/* Filter */}
                {/* <div className="showing-list mb-4">
                  <div className="row align-items-center">
                    <div className="col-lg-4">
                      <div className="show-result text-center text-lg-start">
                        <h6 className="fw-medium">Showing 1-9 of 50 results</h6>
                      </div>
                    </div>
                    <div className="col-lg-8">
                      <div className="show-filter add-course-info">
                        <form action="#">
                          <div className="d-sm-flex justify-content-center justify-content-lg-end mb-1 mb-lg-0">
                            <div className="view-icons mb-2 mb-sm-0">
                              <Link
                                to={route.instructorGrid}
                                className="grid-view active"
                              >
                                <i className="isax isax-element-3" />
                              </Link>
                              <Link
                                to={route.instructorList}
                                className="list-view"
                              >
                                <i className="isax isax-task" />
                              </Link>
                            </div>
                            <select className="form-select">
                              <option>Newly Published</option>
                              <option>Trending Courses</option>
                              <option>Top Rated</option>
                              <option>Free Courses</option>
                            </select>
                            <div className=" search-group">
                              <i className="feather-search" />
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Search"
                              />
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div> */}
                {/* /Filter */}
                <div className="row course-list-cover">
                  {(() => {
                    // Filter tutors by all selected filters
                    let filtered = tutors;
                    if (selectedCategory) {
                      filtered = filtered.filter(t => (t.specialization || []).includes(selectedCategory));
                    }
                    if (selectedInstructor) {
                      filtered = filtered.filter(t => t.title === selectedInstructor);
                    }
                    if (selectedPrice) {
                      if (selectedPrice === 'free') {
                        filtered = filtered.filter(t => t.hourly_rate === '0.00' || t.hourly_rate === 0 || t.hourly_rate === '0');
                      } else if (selectedPrice === 'paid') {
                        filtered = filtered.filter(t => t.hourly_rate !== '0.00' && t.hourly_rate !== 0 && t.hourly_rate !== '0');
                      }
                    }
                    if (selectedLevel) {
                      filtered = filtered.filter(t => {
                        const exp = Number(t.experience_years);
                        if (selectedLevel === 'beginner') return exp >= 0 && exp < 2;
                        if (selectedLevel === 'intermediate') return exp >= 2 && exp < 5;
                        if (selectedLevel === 'advanced') return exp >= 5 && exp < 10;
                        if (selectedLevel === 'expert') return exp >= 10;
                        return true;
                      });
                    }
                    if (selectedRange) {
                      filtered = filtered.filter(t => {
                        const rate = Number(t.hourly_rate);
                        return !isNaN(rate) && rate >= selectedRange[0] && rate <= selectedRange[1];
                      });
                    }
                    return filtered.length > 0 ? (
                      filtered.map((tutor, idx) => (
                        <div className="col-xl-4 col-md-6 d-flex" key={tutor.user_id}>
                          <div className="instructor-item instructor-item-six flex-fill">
                            <div className="instructors-img ">
                              <Link to={route.instructorDetails.replace(":id", tutor.user_id)} tabIndex={0}>
                                <ImageWithBasePath
                                  className="img-fluid"
                                  src={tutor.image || './assets/img/course/course-bg-2.svg'}
                                  alt={tutor.title}
                                />
                              </Link>
                              <div
                                className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-2"
                                key={idx}
                                onClick={() => handleItemClick(idx)}
                              >
                                <span className="verify">
                                  <ImageWithBasePath
                                    src="assets/img/icons/verify-icon.svg"
                                    alt="img"
                                    className="img-fluid"
                                  />
                                </span>
                                <Link
                                  to="#"
                                  className={`favourite ms-auto ${selectedItems[idx] ? "selected" : ""}`}
                                  tabIndex={0}
                                >
                                  <i className="isax isax-heart" />
                                </Link>
                              </div>
                            </div>
                            <div className="instructor-content">
                              <div>
                                <p className="rating mb-2">
                                  <i className="fas fa-star me-1" />
                                  {parseFloat(tutor.avg_rating).toFixed(1)} ({tutor.total_reviews} Reviews)
                                </p>
                                <h3 className="title mb-2">
                                  <Link to={route.instructorDetails.replace(":id", tutor.user_id)}>
                                    {tutor.title}
                                  </Link>
                                </h3>
                                <span className="designation">{tutor.specialization?.[0] || "Specialist"}</span>
                              </div>
                              <div className="d-flex justify-content-between align-items-center instructor-bottom">
                                <div className="d-flex align-items-center">
                                  <span className="d-flex align-items-center">
                                    <i className="isax isax-book-saved5 fs-16 text-secondary me-2" />
                                    {tutor.total_sessions}+ Lesson
                                  </span>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span className="d-flex align-items-center">
                                    <i className="isax isax-timer-start5 fs-16 text-primary me-2" />
                                    {tutor.total_hours_taught}hr
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-12 text-center">
                        <p>No tutors found.</p>
                      </div>
                    );
                  })()}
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
                      <li className={`page-item prev ${meta.page === 1 ? "disabled" : ""}`}>
                        <Link className="page-link" to="#" tabIndex={-1}>
                          <i className="fas fa-angle-left" />
                        </Link>
                      </li>
                      {Array.from({ length: Math.ceil(meta.total / meta.limit) }, (_, i) => (
                        <li key={i} className={`page-item ${meta.page === i + 1 ? "active" : ""}`}>
                          <Link className="page-link" to="#">
                            {i + 1}
                          </Link>
                        </li>
                      ))}
                      <li className={`page-item next ${meta.page === Math.ceil(meta.total / meta.limit) ? "disabled" : ""}`}>
                        <Link className="page-link" to="#">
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
        {/* /Instructor */}
      </>
    </>
  );
};

export default InstructorGrid;
