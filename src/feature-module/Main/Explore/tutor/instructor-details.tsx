import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../../core/common/Breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import { Link, useParams, useLocation, useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { all_routes } from "../../../router/all_routes";
import apiService from "../../../../services/api/api.service";
import { useAuth } from "../../../../context/AuthContext";

const InstructorDetails = () => {
  const route = all_routes;

  const { id } = useParams();

  const location = useLocation();
  const { idToken } = useAuth();
  const navigate = useNavigate();
  const [tutor, setTutor] = useState<any>(null);
  const [availability, setAvailability] = useState<any>(null);
  const [filteredAvailability, setFilteredAvailability] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number | null>(null);
  const [bookError, setBookError] = useState<string>("");
  const [costDetails, setCostDetails] = useState<any>(null);
  const [coupon, setCoupon] = useState("");
  const [creditsToUse, setCreditsToUse] = useState(0);
  const [costLoading, setCostLoading] = useState(false);
  const [costError, setCostError] = useState("");
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [notesInput, setNotesInput] = useState("");

  const tutorId = id || location.state?.tutor_id || location.state?.user_id;

  useEffect(() => {
    const fetchTutor = async () => {
      if (!tutorId || !idToken) return;
      setLoading(true);
      setError("");
      try {
        const res = await apiService.getBasicTutorProfile(tutorId, idToken);
        console.log("Tutor Profile:", res);
        setTutor(res.data || res);
      } catch (err) {
        setError("Failed to load instructor details.");
      } finally {
        setLoading(false);
      }
    };
    fetchTutor();
  }, [tutorId, idToken]);

  useEffect(() => {
    const fetchAvailability = async () => {
      if (!tutorId || !idToken) return;
      const firstDayOfMonth = new Date(year, month, 1);
      const lastDayOfMonth = new Date(year, month + 1, 0);
      const start_date = firstDayOfMonth.toISOString().split('T')[0];
      const end_date = lastDayOfMonth.toISOString().split('T')[0];
      const params = {
        start_date,
        end_date,
        view: 'calendar',
      };
      try {
        const res = await apiService.getTutorAvailabilityCalendar(tutorId, params, idToken);
        console.log('availability',res)
        setAvailability(res.data || res);
        // Filter slots where is_booked === false
        const slots = (res.data?.availability || res.availability || [])
          .filter((slot: any) => slot.is_booked === false 
          // && slot.meetingdetails != null
        );
        setFilteredAvailability(slots);
      } catch (err) { }
    };
    fetchAvailability();
  }, [tutorId, idToken, month, year]);

  const fetchCostBreakdown = async (slotIdx: number, couponCode = coupon, credits = creditsToUse) => {
    if (!filteredAvailability || !Array.isArray(filteredAvailability) || slotIdx == null || !idToken) return;
    const slot = filteredAvailability[slotIdx];
    console.log('slot', slot);
    setCostLoading(true);
    setCostError("");
    try {
      const res = await apiService.calculateLearnerBookingCost({
        availabilitySlotId: slot.id || slot.availability_slot_id,
        tutorProfileId: slot?.tutor_profile?.id,
        startTime: slot.start_time,
        endTime: slot.end_time,
        subject: "Mathematics", // or use selected subject
        notes: notesInput || "Need help with calculus", // use notes from modal
        selectedDuration: slot.duration || 60,
        useCredits: credits > 0,
        creditsToUse: credits,
        discountCode: couponCode,
      }, idToken);
      console.log("Cost Breakdown Response:", res);
      if (res?.success && res.data) {
        setCostDetails(res.data);
        console.log("Cost Details:", res.data);
      } else {
        setCostError("Failed to calculate cost");
      }
    } catch (err: any) {
      console.log("Error fetching cost breakdown:", err);
      // Handle specific error for slot not found/unavailable
      if (err?.message && err?.message.includes('HTTP error! status: 400')) {
        try {
          const match = err.message.match(/response: (\{.*\})/);
          if (match && match[1]) {
            const resp = JSON.parse(match[1]);
            if (resp.error === "Availability slot not found or no longer available") {
              setCostError("This slot is no longer available. Please select another slot.");
              return;
            }
          }
        } catch {}
      }
      setCostError("Failed to calculate cost");
    } finally {
      setCostLoading(false);
    }
  };

  useEffect(() => {
    if (selectedSlotIdx !== null) {
      fetchCostBreakdown(selectedSlotIdx);
    }
  }, [selectedSlotIdx]);

  const instructorDetailsSlider = {
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          infinite: true,
          dots: false,
        },
      },
    ],
  };

  const handleBookSlot = async () => {
    if (selectedSlotIdx === null) {
      setBookError('Please select a slot first.');
      return;
    }
    setBookError("");
    const selectedSlot = availability.availability[selectedSlotIdx];
    console.log('selected slot', selectedSlot);
    try {
      // 1. Call backend to create PaymentIntent for this booking
      const res = await apiService.createOneOnOneSessionPaymentIntent({
        availabilitySlotId: selectedSlot.id || selectedSlot.availability_slot_id,
        tutorProfileId: tutor?.profile?.id || tutor?.profile?.tutor_profile_id,
        startTime: selectedSlot.start_time,
        endTime: selectedSlot.end_time,
        subject: selectedSlot.subject || "anonymous", // or use selected subject
        notes: notesInput || "Need help with calculus", // use notes from modal
        amount: costDetails?.cost_breakdown?.total_amount || selectedSlot.price_override || selectedSlot?.tutor_profile?.hourly_rate,
        selectedDuration: selectedSlot.duration || 60,
      }, idToken || '');

      
      console.log("Payment Intent Response:", res);
      if (res?.success && res.data?.client_secret) {
        // 2. Redirect to StripePaymentPage with clientSecret
        navigate(all_routes.stripeCheckout, {
          state: {
            clientSecret: res.data.client_secret,
            costDetails: costDetails,
            totalAmount: res.data.total_amount,
            currency: res.data.currency,
            paymentIntentId: res.data.payment_intent_id,
            metadata: res.data.metadata,
            paymentType: '1on1'
          }
        });
      } else {
        setBookError('Could not initiate payment.');
      }
    } catch (err) {
      setBookError('Could not initiate payment.');
    }
  };

  return (
    <>
      {/* <Breadcrumb title="Instructor Details" /> */}

      <div className="instructor-detail-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="card bg-light mb-4">
                <div className="card-body instructor-details">
                  <div className="instructor-img">
                    <Link to="#">
                      <img
                        src={tutor?.profile?.photo_url || "/assets/img/user/Avatar.jpg"}
                        alt="Instructor"
                        className="img-fluid rounded shadow-sm"
                      />
                    </Link>
                    {/* <Link to="#" className="btn heart">
                      <i className="isax isax-heart5 text-danger" />
                    </Link> */}
                  </div>
                  <div className="flex-fill">
                    <div className="pb-3 border-bottom mb-3">
                      <div className="d-flex align-items-center justify-content-between mb-1">
                        <h6 className="fw-bold">
                          <Link to="#">{tutor?.profile?.display_name || tutor?.profile?.title}</Link>
                        </h6>
                      </div>
                      <div className="d-flex align-items-center mb-1">
                        <Link to="#" className="fs-14 me-2">
                          {tutor?.profile?.specialization?.join(", ")}
                        </Link>
                        <span className="me-2">
                          <i className="fa-solid fa-star text-warning" />
                        </span>
                        <span className="fs-14">{parseFloat(tutor?.profile?.avg_rating || 0).toFixed(1)} ({tutor?.profile?.total_reviews} Reviews)</span>
                      </div>
                      <div>
                        <p>{tutor?.profile?.bio}</p>
                      </div>
                      <div>
                        <h3>{tutor?.profile?.hourly_rate}</h3>
                      </div>
                      <div>
                        <h4>{tutor?.profile?.currency}/hr</h4>
                      </div>
                    </div>
                    {/* <div className="d-flex align-items-center justify-content-between flex-wrap">
                      <div className="d-flex align-items-center counts-details">
                        <span className="d-flex align-items-center me-4">
                          <span className="d-flex align-items-center">
                            <i className="isax isax-book-saved5 fs-16 text-secondary me-2" />
                          </span>
                          {tutor?.profile?.total_sessions}+ Lesson
                        </span>
                        <span className="d-flex align-items-center">
                          <span className="d-flex align-items-center">
                            <i className="isax isax-profile-2user5 fs-16 text-secondary me-2" />
                          </span>
                          {tutor?.profile?.total_hours_taught}hr
                        </span>
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h5 className="mb-3">About Me</h5>
                  <p className="mb-3">
                    {tutor?.profile?.bio || "No additional information available."}
                  </p>
                  <Link to="#" className="read-more-btn">
                    Read More
                  </Link>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h5 className="mb-3">Education</h5>
                  <div className="education-flow">
                    {Array.isArray(tutor?.profile?.education) && tutor.profile.education.length > 0 ? (
                      tutor.profile.education.map((edu: string, idx: number) => (
                        <div className="ps-4 pb-4 timeline-flow" key={idx}>
                          <div>
                            <h6 className="mb-1">{edu}</h6>
                          </div>
                          {/* <p className="fs-16">
                            International University - (2004 - 2010)
                          </p> */}
                        </div>
                      ))
                    ) : (
                      <div className="ps-4 pb-4 timeline-flow">
                        <div>
                          <h6 className="mb-1">No education data available</h6>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* <div className="card">
                <div className="card-body">
                  <h5 className="mb-3">Experience</h5>
                  <div className="d-flex align-items-center mb-4">
                    <span className="bg-light border avatar avatar-lg text-gray-9 flex-shrink-0 me-3">
                      <i className="isax isax-briefcase" />
                    </span>
                    <div>
                      <h6 className="mb-1">
                        Web Design &amp; Development Team Leader
                      </h6>
                      <p>Creative Agency - (2013 - 2016)</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="bg-light border avatar avatar-lg text-gray-9 flex-shrink-0 me-3">
                      <i className="isax isax-briefcase" />
                    </span>
                    <div>
                      <h6 className="mb-1">Project Manager</h6>
                      <p>CJobcy Technology Pvt.Ltd - (Present)</p>
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div className="card border-0">
                <div className="card-body p-0">
                  <h5 className="mb-3">Courses</h5>
                  <Slider {...instructorDetailsSlider} className="course-carousal">
                    <div>
                      <div className="course-item course-item-three mx-2 mb-0">
                        <div className="course-carousal-img position-relative overflow-hidden rounded-3 mb-3">
                          <Link to={route.courseDetails}>
                            <ImageWithBasePath
                              className="img-fluid rounded-3"
                              src="./assets/img/course/course-02.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-2">
                            <Link className="like" to="#">
                              <i className="isax isax-heart color-active" />
                            </Link>
                          </div>
                        </div>
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div className="d-flex align-items-center">
                            <div className="avatar avatar-sm rounded-circle">
                              <ImageWithBasePath
                                className="img-fluid rounded-circle object-fit-cover"
                                src="./assets/img/avatar/avatar2.jpg"
                                alt="img"
                              />
                            </div>
                            <p className="ms-2">
                              <Link to={route.instructorDetails}>Ana Reyes</Link>
                            </p>
                          </div>
                          <span className="tag-btn">Wordpress</span>
                        </div>
                        <h5 className="mt-3 mb-2 text-truncate line-clamb-2">
                          <Link to={route.courseDetails}>
                            Wordpress for Beginners - Master Wordpress Quickly
                          </Link>
                        </h5>
                        <div className="d-flex align-items-center">
                          <i className="ti ti-star-filled text-warning" />
                          <p className="ms-2">4.4 (160 Reviews)</p>
                        </div>
                        <div className="d-flex justify-content-between mt-3 align-items-center">
                          <h6 className="fs-16 text-secondary">$140</h6>
                          <Link
                            to={route.courseGrid}
                            className="btn view-course-btn"
                          >
                            View Course
                            <i className="fs-8 fas fa-angle-right ms-2" />
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="course-item course-item-three mx-2 mb-0">
                        <div className="course-carousal-img position-relative overflow-hidden rounded-3 mb-3">
                          <Link to={route.courseDetails}>
                            <ImageWithBasePath
                              className="img-fluid rounded-3"
                              src="./assets/img/course/course-03.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-2">
                            <Link className="like" to="#">
                              <i className="isax isax-heart color-active" />
                            </Link>
                          </div>
                        </div>
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div className="d-flex align-items-center">
                            <div className="avatar avatar-sm rounded-circle">
                              <ImageWithBasePath
                                className="img-fluid rounded-circle object-fit-cover"
                                src="./assets/img/avatar/avatar3.jpg"
                                alt="img"
                              />
                            </div>
                            <p className="ms-2">
                              <Link to={route.instructorDetails}>
                                Andrew Pirtle
                              </Link>
                            </p>
                          </div>
                          <span className="tag-btn">Design</span>
                        </div>
                        <h5 className="mt-3 mb-2 text-truncate line-clamb-2">
                          <Link to={route.courseDetails}>
                            Sketch from A to Z (2024): Become an app designer
                          </Link>
                        </h5>
                        <div className="d-flex align-items-center">
                          <i className="ti ti-star-filled text-warning" />
                          <p className="ms-2">4.6 (170 Reviews)</p>
                        </div>
                        <div className="d-flex justify-content-between mt-3 align-items-center">
                          <h6 className="fs-16 text-secondary">$160</h6>
                          <Link
                            to={route.courseGrid}
                            className="btn view-course-btn"
                          >
                            View Course
                            <i className="fs-8 fas fa-angle-right ms-2" />
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="course-item course-item-three mx-2 mb-0">
                        <div className="course-carousal-img position-relative overflow-hidden rounded-3 mb-3">
                          <Link to={route.courseDetails}>
                            <ImageWithBasePath
                              className="img-fluid rounded-3"
                              src="./assets/img/course/course-04.jpg"
                              alt="img"
                            />
                          </Link>
                          <div className="position-absolute start-0 top-0 d-flex align-items-start w-100 z-index-2 p-2">
                            <Link className="like" to="#">
                              <i className="isax isax-heart color-active" />
                            </Link>
                          </div>
                        </div>
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div className="d-flex align-items-center">
                            <div className="avatar avatar-sm rounded-circle">
                              <ImageWithBasePath
                                className="img-fluid rounded-circle object-fit-cover"
                                src="./assets/img/avatar/avatar4.jpg"
                                alt="img"
                              />
                            </div>
                            <p className="ms-2">
                              <Link to={route.instructorDetails}>Christy</Link>
                            </p>
                          </div>
                          <span className="tag-btn">Programming</span>
                        </div>
                        <h5 className="mt-3 mb-2">
                          <Link
                            to={route.courseDetails}
                            className=" text-truncate line-clamb-2"
                          >
                            Build Responsive Real World Websites with Crash
                            Course
                          </Link>
                        </h5>
                        <div className="d-flex align-items-center">
                          <i className="ti ti-star-filled text-warning" />
                          <p className="ms-2">4.2 (220 Reviews)</p>
                        </div>
                        <div className="d-flex justify-content-between mt-3 align-items-center">
                          <h6 className="fs-16 text-secondary">$200</h6>
                          <Link
                            to={route.courseGrid}
                            className="btn view-course-btn"
                          >
                            View Course
                            <i className="fs-8 fas fa-angle-right ms-2" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Slider>
                </div>
              </div> */}
            </div>
            <div className="col-lg-4">
              <div className="card">
                {/* <div className="card-body">
                  <h5 className="mb-3">Certifications</h5>
                  <div className="d-flex align-items-center">
                    <div className="certificate-img rounded-circle me-2">
                      <ImageWithBasePath
                        src="assets/img/certificates/certificate-01.svg"
                        alt="img"
                        className="img-fluid"
                      />
                    </div>
                    <div className="certificate-img rounded-circle me-2">
                      <ImageWithBasePath
                        src="assets/img/certificates/certificate-02.svg"
                        alt="img"
                        className="img-fluid"
                      />
                    </div>
                    <div className="certificate-img rounded-circle me-2">
                      <ImageWithBasePath
                        src="assets/img/certificates/certificate-03.svg"
                        alt="img"
                        className="img-fluid"
                      />
                    </div>
                    <div className="certificate-img rounded-circle">
                      <h6>
                        {tutor?.profile?.certifications.join(", ")}
                        <br />
                      </h6>
                    </div>
                  </div>
                </div> */}
              </div>
              <div className="card">
                <div className="card-body">
                  <h5 className="mb-3">Contact Details</h5>
                  <div className="d-flex align-items-center mb-4">
                    <span className="contact-icon rounded-circle d-flex align-items-center justify-content-center me-3">
                      <i className="fa-regular fa-envelope" />
                    </span>
                    <div>
                      <h6 className="mb-0">Email</h6>
                      <p className="mb-0">{tutor?.profile?.email}</p>
                    </div>
                  </div>
                  {/* <div className="d-flex align-items-center mb-4">
                    <span className="contact-icon rounded-circle d-flex align-items-center justify-content-center me-3">
                      <i className="isax isax-location" />
                    </span>
                    <div>
                      <h6 className="fs-16 fw-medium text-gray-9 mb-0">
                        Address
                      </h6>
                      <p className="mb-0 text-truncate">
                        877 Ferry Street, Huntsville, Alabama
                      </p>
                    </div>
                  </div> */}
                  <div className="d-flex align-items-center">
                    <span className="contact-icon rounded-circle d-flex align-items-center justify-content-center me-3">
                      <i className="isax isax-call" />
                    </span>
                    <div>
                      <h6 className="fs-16 fw-medium text-gray-9 mb-0">
                        Phone
                      </h6>
                      <p className="mb-0">{tutor?.profile?.phone_number || "N/A"} </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h5 className="mb-3">Tutor Availability</h5>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <button className="btn btn-outline-secondary btn-sm" onClick={() => {
                      if (month === 0) {
                        setMonth(11);
                        setYear(year - 1);
                      } else {
                        setMonth(month - 1);
                      }
                    }}>Prev</button>
                    <h5 className="mb-0">{new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' })}</h5>
                    <button className="btn btn-outline-secondary btn-sm" onClick={() => {
                      if (month === 11) {
                        setMonth(0);
                        setYear(year + 1);
                      } else {
                        setMonth(month + 1);
                      }
                    }}>Next</button>
                  </div>

                  <div className="mb-3">
                    {filteredAvailability && Array.isArray(filteredAvailability) && filteredAvailability.length > 0 ? (
                      filteredAvailability.map((slot: any, idx: number) => {
                        const start = new Date(slot.start_time);
                        const end = new Date(slot.end_time);
                        const dateLabel = start.toISOString().slice(0, 10);
                        const startTime = `${start.getUTCHours().toString().padStart(2, '0')}:${start.getUTCMinutes().toString().padStart(2, '0')}`;
                        const endTime = `${end.getUTCHours().toString().padStart(2, '0')}:${end.getUTCMinutes().toString().padStart(2, '0')}`;
                        const isSelected = selectedSlotIdx === idx;
                        return (
                          <div key={idx} className="mb-3">
                            <button
                              type="button"
                              className="w-100"
                              style={{
                                minWidth: 120,
                                minHeight: 40,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: isSelected ? '#e3f0ff' : '#f7f7f7',
                                border: isSelected ? '2px solid #1976d2' : '1.5px solid #e0e0e0',
                                fontWeight: 500,
                                fontSize: '1.05rem',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                outline: isSelected ? '2px solid #1976d2' : 'none',
                                boxShadow: isSelected ? '0 0 0 2px #b3d0f7' : 'none',
                                transition: 'all 0.15s',
                                marginBottom: 0,
                                marginTop: 0,
                              }}
                              onClick={() => {
                                setSelectedSlotIdx(idx);
                                setBookError("");
                                setShowNotesModal(true);
                              }}
                            >
                              <span style={{ fontSize: '1rem', color: '#222', fontWeight: 700, marginBottom: 2 }}>{dateLabel} | {startTime} - {endTime}</span>
                              <span style={{ fontSize: '0.95rem', color: '#555', fontWeight: 600, marginTop: 4 }}>
                                Price: {slot.price_override ? `${slot.price_override}` : `${tutor?.profile?.hourly_rate}`}
                              </span>
                            </button>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-muted">No slots available</div>
                    )}
                  </div>

                  {/* Notes Modal */}
                  {showNotesModal && (
                    <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
                      <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                          <div className="modal-header">
                            <h5 className="modal-title">Add Notes for Tutor</h5>
                            <button type="button" className="btn-close" onClick={() => setShowNotesModal(false)}></button>
                          </div>
                          <div className="modal-body">
                            <textarea
                              className="form-control"
                              rows={4}
                              placeholder="Describe what you need help with..."
                              value={notesInput}
                              onChange={e => setNotesInput(e.target.value)}
                            />
                          </div>
                          <div className="modal-footer">
                            <button type="button" className="btn btn-primary" onClick={() => setShowNotesModal(false)}>
                              Save Notes
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="card mb-3" style={{maxWidth: 400, margin: '0 auto', boxShadow: '0 2px 12px #0001'}}>
                <div className="card-body">
                  <div className="mb-2 fw-bold" style={{fontSize: '1.1rem'}}>Have a discount coupon?</div>
                  <div className="input-group mb-2">
                    <input type="text" className="form-control" placeholder="Enter coupon code" style={{maxWidth: 180}} value={coupon} onChange={e => setCoupon(e.target.value)} />
                    <button className="btn btn-outline-secondary" type="button" disabled={costLoading || selectedSlotIdx === null} onClick={() => { if (selectedSlotIdx !== null) fetchCostBreakdown(selectedSlotIdx, coupon, creditsToUse); }}>Apply</button>
                  </div>
                  <div className="input-group mb-2">
                    <input type="number" className="form-control" placeholder="Credits to use" style={{maxWidth: 120}} min={0} value={creditsToUse} onChange={e => setCreditsToUse(Number(e.target.value))} />
                    <button className="btn btn-outline-secondary" type="button" disabled={costLoading || selectedSlotIdx === null} onClick={() => { if (selectedSlotIdx !== null) fetchCostBreakdown(selectedSlotIdx, coupon, creditsToUse); }}>Apply Credits</button>
                  </div>
                  {costError && <div className="text-danger mb-2">{costError}</div>}
                </div>
              </div>
              <div className="card mb-3" style={{maxWidth: 400, margin: '0 auto', boxShadow: '0 2px 12px #0001'}}>
                <div className="card-body p-3">
                  <div className="fw-bold mb-2" style={{fontSize: '1.08rem'}}>Cost Breakdown</div>
                  {costLoading ? (
                    <div>Loading...</div>
                  ) : costDetails ? (
                    <>
                      <div className="d-flex justify-content-between mb-1">
                        <span>Base Price</span>
                        <span>${costDetails.cost_breakdown.session_fee}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span>Discount</span>
                        <span>- ${costDetails.cost_breakdown.discount_amount}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span>Total Tax amount</span>
                        <span>${costDetails.cost_breakdown.tax_amount}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span>Platform Fee</span>
                        <span>${costDetails.cost_breakdown.platform_fee}</span>
                      </div>
                      <hr className="my-2" />
                      <div className="d-flex justify-content-between fw-bold">
                        <span>Total</span>
                        <span>${costDetails.cost_breakdown.total_amount}</span>
                      </div>
                    </>
                  ) : (
                    <div>Select a slot to see cost breakdown.</div>
                  )}
                </div>
              </div>
              <div className="card">
                <div className="card-body">
                  <h5 className="mb-3">Cost Breakdown</h5>
                  <div className="d-flex flex-column align-items-center mb-3">
                    {bookError && <div style={{ color: '#b02a37', marginBottom: 8, fontWeight: 500 }}>{bookError}</div>}
                    <button
                      className="btn btn-primary"
                      style={{minWidth: 180, fontWeight: 600, fontSize: '1.08rem'}}
                      onClick={handleBookSlot}
                    >
                      Book Slot
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InstructorDetails;
