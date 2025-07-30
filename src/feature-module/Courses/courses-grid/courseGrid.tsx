import React, { useEffect, useState } from 'react';
import Breadcrumb from '../../../core/common/Breadcrumb/breadcrumb';
import type { SliderSingleProps } from 'antd';
import { Slider } from 'antd';
import { Link } from 'react-router-dom';
import ImageWithBasePath from '../../../core/common/imageWithBasePath';
import { all_routes } from '../../router/all_routes';
import { apiService } from '../../../services/api/api.service';

const CourseGrid = () => {
  const formatter: NonNullable<SliderSingleProps['tooltip']>['formatter'] = (value) => `$${value}`;
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiService.getCourses({ page: currentPage, limit: 9 });
        // Fallbacks for response structure
        let courseList: any[] = [];
        if (Array.isArray(response)) {
          courseList = response;
        } else if (Array.isArray(response?.data)) {
          courseList = response.data;
        } else if (Array.isArray(response?.courses)) {
          courseList = response.courses;
        }
        setCourses(courseList);
        setTotalPages(response?.totalPages ?? response?.total_pages ?? 1);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch courses');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <>
      <Breadcrumb title='Course Grid'/>
      {/* Course */}
      <section className="course-content">
        <div className="container">
          <div className="row align-items-baseline">
            <div className="col-lg-3 theiaStickySidebar">
              <div className="filter-clear">
                <div className="clear-filter mb-4 pb-lg-2 d-flex align-items-center justify-content-between">
                  <h5>
                    <i className="feather-filter me-2" />
                    Filters
                  </h5>
                  <Link to="#" className="clear-text">
                    Clear
                  </Link>
                </div>
                <div className="accordion accordion-customicon1 accordions-items-seperate">
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingcustomicon1One">
                      <Link
                        to="#"
                        className="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsecustomicon1One"
                        aria-expanded="false"
                        aria-controls="collapsecustomicon1One"
                      >
                        Categories <i className="fa-solid fa-chevron-down" />
                      </Link>
                    </h2>
                    <div
                      id="collapsecustomicon1One"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingcustomicon1One"
                      data-bs-parent="#accordioncustomicon1Example"
                      style={{}}
                    >
                      <div className="accordion-body">
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Backend (3)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> CSS (2)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Frontend (2)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> General (2)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input
                              type="checkbox"
                              name="select_specialist"
                              defaultChecked
                            />
                            <span className="checkmark" /> IT &amp; Software (2)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Photography (2)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Programming Language (3)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check mb-0">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Technology (2)
                          </label>
                        </div>
                        <Link to="#" className="see-more-btn">
                          See More
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingcustomicon1Two">
                      <Link
                        to="#"
                        className="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsecustomicon1Two"
                        aria-expanded="false"
                        aria-controls="collapsecustomicon1Two"
                      >
                        Instructors
                        <i className="fa-solid fa-chevron-down" />
                      </Link>
                    </h2>
                    <div
                      id="collapsecustomicon1Two"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingcustomicon1Two"
                      data-bs-parent="#accordioncustomicon1Example"
                    >
                      <div className="accordion-body">
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Keny White (10)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Hinata Hyuga (5)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> John Doe (3)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check mb-0">
                            <input
                              type="checkbox"
                              name="select_specialist"
                              defaultChecked
                            />
                            <span className="checkmark" /> Nicole Brown
                          </label>
                        </div>
                        <Link to="#" className="see-more-btn">
                          See More
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingcustomicon1Three">
                      <Link
                        to="#"
                        className="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsecustomicon1Three"
                        aria-expanded="false"
                        aria-controls="collapsecustomicon1Three"
                      >
                        Price
                        <i className="fa-solid fa-chevron-down" />
                      </Link>
                    </h2>
                    <div
                      id="collapsecustomicon1Three"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingcustomicon1Three"
                      data-bs-parent="#accordioncustomicon1Example"
                    >
                      <div className="accordion-body">
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> All (10)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Free (5)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one mb-0">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Paid (3)
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingcustomicon1Four">
                      <Link
                        to="#"
                        className="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsecustomicon1Four"
                        aria-expanded="false"
                        aria-controls="collapsecustomicon1Four"
                      >
                        Range
                        <i className="fa-solid fa-chevron-down" />
                      </Link>
                    </h2>
                    <div
                      id="collapsecustomicon1Four"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingcustomicon1Four"
                      data-bs-parent="#accordioncustomicon1Example"
                    >
                      <div className="accordion-body">
                        <div className="filter-range">
                        <Slider range tooltip={{ formatter }}  min={50} max={5695} defaultValue={[50, 2000]}  />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingcustomicon1Five">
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
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            Beginner (10)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" /> Intermediate (5)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            Advanced (21)
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one mb-0">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            Expert (3)
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingcustomicon1Six">
                      <Link
                        to="#"
                        className="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsecustomicon1Six"
                        aria-expanded="false"
                        aria-controls="collapsecustomicon1Six"
                      >
                        Reviews <i className="fa-solid fa-chevron-down" />
                      </Link>
                    </h2>
                    <div
                      id="collapsecustomicon1Six"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingcustomicon1Six"
                      data-bs-parent="#accordioncustomicon1Example"
                    >
                      <div className="accordion-body">
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning" />
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-light" />
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-light me-1" />
                            <i className="fa-solid fa-star text-light" />
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-light me-1" />
                            <i className="fa-solid fa-star text-light me-1" />
                            <i className="fa-solid fa-star text-light" />
                          </label>
                        </div>
                        <div>
                          <label className="custom_check custom_one mb-0">
                            <input type="checkbox" name="select_specialist" />
                            <span className="checkmark" />
                            <i className="fa-solid fa-star text-warning me-1" />
                            <i className="fa-solid fa-star text-light me-1" />
                            <i className="fa-solid fa-star text-light me-1" />
                            <i className="fa-solid fa-star text-light me-1" />
                            <i className="fa-solid fa-star text-light" />
                          </label>
                        </div>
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
                        {loading ? 'Loading...' : `Showing ${courses.length} results`}
                      </h6>
                    </div>
                  </div>
                  <div className="col-lg-8">
                    <div className="show-filter add-course-info">
                      <form action="#">
                        <div className="d-sm-flex justify-content-center justify-content-lg-end mb-1 mb-lg-0">
                          <div className="view-icons mb-2 mb-sm-0">
                            <Link to={all_routes.courseGrid} className="grid-view active">
                              <i className="isax isax-element-3" />
                            </Link>
                            <Link to={all_routes.courseList} className="list-view">
                              <i className="isax isax-task" />
                            </Link>
                          </div>
                          <select className="form-select">
                            <option>Newly Published </option>
                            <option>Trending Courses</option>
                            <option>Top Rated</option>
                            <option>Free Courses</option>
                          </select>
                          <div className=" search-group">
                            <i className="isax isax-search-normal-1" />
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
              </div>
              {/* /Filter */}
              <div className="row">
                {error && (
                  <div className="col-12 text-center">
                    <p className="text-danger">{error}</p>
                  </div>
                )}
                {!loading && courses.length === 0 && !error && (
                  <div className="col-12 text-center">
                    <p>No courses found.</p>
                  </div>
                )}
                {courses.map((course) => (
                  <div className="col-xl-4 col-md-6" key={course.id}>
                    <div className="course-item-two course-item mx-0">
                      <div className="course-img">
                        <Link to={all_routes.courseDetails.replace(":id", course.id)}>
                          <ImageWithBasePath
                            src={course.image || './assets/img/course/course-watch-01.jpg'}
                            alt={course.title}
                            className="img-fluid"
                          />
                        </Link>
                        <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-3">
                          <Link to="#" className="fav-icon ms-auto">
                            <i className="isax isax-heart" />
                          </Link>
                        </div>
                      </div>
                      <div className="course-content">
                        <div className="d-flex justify-content-between mb-2">
                          <div className="d-flex align-items-center">
                            {course.instructor && (
                              <>
                                <Link to={all_routes.instructorDetails.replace(":id", course.instructor.id)} className="avatar avatar-sm">
                                  <ImageWithBasePath
                                    src={course.instructor.image || "assets/img/user/user-29.jpg"}
                                    alt={course.instructor.name}
                                    className="img-fluid avatar avatar-sm rounded-circle"
                                  />
                                </Link>
                                <div className="ms-2">
                                  <Link to={all_routes.instructorDetails.replace(":id", course.instructor.id)} className="link-default fs-14">
                                    {course.instructor.name}
                                  </Link>
                                </div>
                              </>
                            )}
                          </div>
                          <span className="badge badge-light rounded-pill bg-light d-inline-flex align-items-center fs-13 fw-medium mb-0">
                            {course.category || 'Category'}
                          </span>
                        </div>
                        <h6 className="title mb-2">
                          <Link to={all_routes.courseDetails.replace(":id", course.id)}>
                            {course.title}
                          </Link>
                        </h6>
                        <p className="d-flex align-items-center mb-3">
                          <i className="fa-solid fa-star text-warning me-2" />
                          {course.rating ?? 'N/A'} ({course.reviewCount ?? 0} Reviews)
                        </p>
                        <div className="d-flex align-items-center justify-content-between">
                          <h5 className="text-secondary mb-0">${course.price ?? 'N/A'}</h5>
                          <Link
                            to={all_routes.courseDetails.replace(":id", course.id)}
                            className="btn btn-dark btn-sm d-inline-flex align-items-center"
                          >
                            View Course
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
                  <p className="pagination-text">
                    Page {currentPage} of {totalPages}
                  </p>
                </div>
                <div className="col-md-10">
                  <ul className="pagination lms-page justify-content-center justify-content-md-end mt-2 mt-md-0">
                    <li className={`page-item prev ${currentPage === 1 ? 'disabled' : ''}`}>
                      <Link
                        className="page-link"
                        to="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage > 1) handlePageChange(currentPage - 1);
                        }}
                      >
                        <i className="fas fa-angle-left" />
                      </Link>
                    </li>
                    {[...Array(totalPages)].map((_, i) => (
                      <li
                        key={i}
                        className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                      >
                        <Link
                          className="page-link"
                          to="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(i + 1);
                          }}
                        >
                          {i + 1}
                        </Link>
                      </li>
                    ))}
                    <li className={`page-item next ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <Link
                        className="page-link"
                        to="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (currentPage < totalPages) handlePageChange(currentPage + 1);
                        }}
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
  );
};

export default CourseGrid;
