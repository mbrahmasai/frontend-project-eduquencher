// import React, { useEffect, useState } from "react";
import React, { useEffect, useState, useMemo } from "react";
import Breadcrumb from "../../../../core/common/Breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../../core/common/imageWithBasePath";
import { Link, useParams, useLocation, useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { all_routes } from "../../../router/all_routes";
import apiService from "../../../../services/api/api.service";
import { useAuth } from "../../../../context/AuthContext";

const InstructorDetails = () => {
  // Additional tutor info states
  const [comprehensiveProfile, setComprehensiveProfile] = useState<any>(null);
  const [expertise, setExpertise] = useState<any>(null);
  const [education, setEducation] = useState<any>(null);
  const [reviews, setReviews] = useState<any>({});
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
  const [expanded, setExpanded] = React.useState(false);

  const tutorId = useMemo(() => id || location.state?.tutor_id || location.state?.user_id, [id, location.state]);

  useEffect(() => {
    const fetchAllTutorInfo = async () => {
      if (!tutorId || !idToken) return;
      setLoading(true);
      setError("");
      try {
        // Basic profile
        const basicRes = await apiService.getBasicTutorProfile(tutorId, idToken);
        setTutor(basicRes.data || basicRes);
        // Comprehensive profile
        const compRes = await apiService.getComprehensiveTutorProfile(tutorId, idToken);
        setComprehensiveProfile(compRes.data || compRes);
        // Expertise
        const expRes = await apiService.getTutorExpertise(tutorId, idToken);
        console.log('Expertise Response:', expRes);
        setExpertise(expRes.data || expRes);
        // Education
        const eduRes = await apiService.getTutorEducation(tutorId, idToken);
        console.log('Education Response:', eduRes);
        setEducation(eduRes.data || eduRes);
        // Reviews
        const revRes = await apiService.getTutorReviews(tutorId, {} , idToken);
        console.log('Reviews Response:', revRes);
        setReviews(revRes.data || revRes || {});
      } catch (err) {
        setError("Failed to load instructor details.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllTutorInfo();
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
    const selectedSlot = filteredAvailability[selectedSlotIdx];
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
    {/* Comprehensive Profile */}


      {/* <Breadcrumb title="Instructor Details" /> */}
      

      <div className="instructor-detail-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="card bg-light mb-4">
                <div className="card-body instructor-details">
                  <div className="row justify-content-between align-items-center">
                    <div className="col-md-6 align-items-center border-end">
                      <div className="d-flex justify-content-center align-items-center mb-3" style={{width: '100%'}}>
                        <img
                          src={tutor?.profile?.avatar || "/assets/img/user/Avatar.jpg"}
                          alt="Instructor"
                          className="img-fluid rounded-circle border"
                          style={{maxWidth:100, boxShadow:'0 2px 8px #0002'}}
                        />
                      </div>
                      {/* <div className="fw-bold fs-4 mb-1">{comprehensiveProfile?.display_name || comprehensiveProfile?.title || ""}</div> */}
                      <div className="text-muted mb-2">Profile title: {comprehensiveProfile?.title || ""}</div>
                      <div className="mb-2">
                        Status: <span className={`badge px-3 py-2 ${comprehensiveProfile?.is_verified ? 'bg-success' : 'bg-success'}`}>{comprehensiveProfile?.is_verified ? "Verified" : "Verified"}</span>
                      </div>
                      {comprehensiveProfile?.verification_date && (
                        <div className="mb-2 text-muted" style={{fontSize:'0.95rem'}}>
                          <i className="fa fa-calendar-check me-1" />Verified on: {new Date(comprehensiveProfile.verification_date).toLocaleDateString()}
                        </div>
                      )}
                      <div className="mb-2">
                        <span className="me-2"><i className="fa fa-globe" /> {comprehensiveProfile?.timezone || ""}</span>
                      </div>
                      <div className="mb-2">
                        <span className="me-2"><i className="fa fa-language" /> {Array.isArray(comprehensiveProfile?.languages) ? comprehensiveProfile.languages.map((lang:string,idx:number)=>(<span key={idx} className="badge bg-primary text-white mx-1">{lang}</span>)) : comprehensiveProfile?.languages || ""}</span>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="pb-3 border-bottom mb-3">
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <h6 className="fw-bold">
                            <Link to="#">{comprehensiveProfile?.display_name || comprehensiveProfile?.title || "Instructor"}</Link>
                          </h6>
                        </div>
                        <div className="d-flex align-items-center mb-1">
                          <span className="fs-14 me-2">
                            {Array.isArray(comprehensiveProfile?.specialization) && comprehensiveProfile?.specialization.length > 0
                              ? comprehensiveProfile.specialization.join(", ")
                              : ""}
                          </span>
                          <span className="me-2">
                            <i className="fa-solid fa-star text-warning" />
                          </span>
                          <span className="fs-14">{parseFloat(comprehensiveProfile?.avg_rating || 0).toFixed(1)} ({comprehensiveProfile?.total_reviews || 0} Reviews)</span>
                        </div>
                        {/* <div>
                          <p>{comprehensiveProfile?.bio || "No bio provided."}</p>
                        </div> */}
                        <div>
                          <h3>{comprehensiveProfile?.hourly_rate || "-"}</h3>
                        </div>
                        <div>
                          <h4>{comprehensiveProfile?.currency ? `${comprehensiveProfile?.currency}/hr` : ""}</h4>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between flex-wrap">
                        <div className="d-flex align-items-center counts-details">
                          <span className="d-flex align-items-center me-4">
                            <span className="d-flex align-items-center">
                              <i className="isax isax-book-saved5 fs-16 text-secondary me-2" />
                            </span>
                            {comprehensiveProfile?.total_sessions || 0}+ Lesson
                          </span>
                          <span className="d-flex align-items-center">
                            <span className="d-flex align-items-center">
                              <i className="isax isax-profile-2user5 fs-16 text-secondary me-2" />
                            </span>
                            {comprehensiveProfile?.total_hours_taught || 0} hr
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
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


    {/* {comprehensiveProfile && ( */}
    {comprehensiveProfile && (
      <>
        {/* Profile Card */}
        {/* <div className="card mb-3">
          <div className="card-body text-center">
            <img
              src={comprehensiveProfile.photo_url || "/assets/img/user/Avatar.jpg"}
              alt="Instructor"
              className="img-fluid rounded-circle border mb-2"
              style={{maxWidth:100, boxShadow:'0 2px 8px #0002'}}
            />
            <div className="fw-bold fs-4 mb-1">{comprehensiveProfile.display_name || comprehensiveProfile.title}</div>
            <div className="text-muted mb-2">{comprehensiveProfile.title}</div>
            <div className="mb-2">
              <span className={`badge px-3 py-2 ${comprehensiveProfile.is_verified ? 'bg-success' : 'bg-secondary'}`}>{comprehensiveProfile.is_verified ? "Verified" : "Not Verified"}</span>
            </div>
            {comprehensiveProfile.verification_date && (
              <div className="mb-2 text-muted" style={{fontSize:'0.95rem'}}>
                <i className="fa fa-calendar-check me-1" />Verified on: {new Date(comprehensiveProfile.verification_date).toLocaleDateString()}
              </div>
            )}
            <div className="mb-2">
              <span className="me-2"><i className="fa fa-globe" /> {comprehensiveProfile.timezone}</span>
            </div>
            <div className="mb-2">
              <span className="me-2"><i className="fa fa-language" /> {Array.isArray(comprehensiveProfile.languages) ? comprehensiveProfile.languages.map((lang:string,idx:number)=>(<span key={idx} className="badge bg-info text-dark mx-1">{lang}</span>)) : comprehensiveProfile.languages}</span>
            </div>
          </div>
        </div> */}
        {/* About Card */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3"><i className="fa fa-user me-2" />About</h5>
            {(() => {
              const bio = comprehensiveProfile.bio || "No bio provided.";
              const maxLen = 180;
              const isLong = bio.length > maxLen;
              return (
                <>
                  <div className="mb-2">
                    <strong>Bio:</strong> <span className="text-muted">{isLong && !expanded ? bio.slice(0, maxLen) + "..." : bio}</span>
                  </div>
                  {isLong && (
                    <button
                      type="button"
                      className="btn btn-link p-0 read-more-btn"
                      style={{fontWeight:600, fontSize:'1rem'}}
                      onClick={() => setExpanded(e => !e)}
                    >
                      {expanded ? "Show Less" : "Read More"}
                    </button>
                  )}
                </>
              );
            })()}
            {comprehensiveProfile.teaching_philosophy && (
              <div className="mb-2"><strong>Teaching Philosophy:</strong> <span className="text-muted">{comprehensiveProfile.teaching_philosophy}</span></div>
            )}
          </div>
        </div>
        {/* Experience & Rates Card */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3"><i className="fa fa-briefcase me-2" />Experience & Rates</h5>
            <div className="row mb-2">
              <div className="col-6"><strong>Experience:</strong> <span className="text-muted">{comprehensiveProfile.experience_years} years</span></div>
              <div className="col-6"><strong>Hourly Rate:</strong> <span className="text-muted">{comprehensiveProfile.hourly_rate} {comprehensiveProfile.currency}/hr</span></div>
            </div>
          </div>
        </div>
        {/* Stats Card */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3"><i className="fa fa-chart-bar me-2" />Stats</h5>
            <div className="row mb-2">
              <div className="col-6"><strong>Total Sessions:</strong> <span className="text-muted">{comprehensiveProfile.total_sessions}</span></div>
              <div className="col-6"><strong>Total Hours Taught:</strong> <span className="text-muted">{comprehensiveProfile.total_hours_taught}</span></div>
            </div>
            <div className="row mb-2 align-items-center">
              <div className="col-6">
                <strong>Average Rating:</strong>
                <span className="ms-2 text-warning">
                  {Array.from({length: Math.round(parseFloat(comprehensiveProfile.avg_rating || 0))}).map((_,i)=>(<i key={i} className="fa fa-star" />))}
                  <span className="ms-1">{parseFloat(comprehensiveProfile.avg_rating || 0).toFixed(1)}</span>
                </span>
                <span className="ms-2 text-muted">({comprehensiveProfile.total_reviews} Reviews)</span>
              </div>
              <div className="col-6">
                <strong>Buffer Time:</strong> <span className="text-muted" title="Time between sessions">{comprehensiveProfile.buffer_time_minutes} min</span>
              </div>
            </div>
          </div>
        </div>
        {/* Booking Policies Card */}
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="mb-3"><i className="fa fa-calendar-alt me-2" />Booking Policies</h5>
            <div className="row mb-2">
              <div className="col-6"><strong>Advance Booking:</strong> <span className="text-muted">up to {comprehensiveProfile.advance_booking_days} days</span></div>
              <div className="col-6"><strong>Cancellation Policy:</strong> <span className="text-muted">{comprehensiveProfile.cancellation_hours} hrs before</span></div>
            </div>
            <div className="row mb-2">
              <div className="col-6"><strong>Reschedule Policy:</strong> <span className="text-muted">{comprehensiveProfile.reschedule_hours} hrs before</span></div>
            </div>
          </div>
        </div>
        {/* Teaching Stats Card */}
        {comprehensiveProfile.teaching_stats && (
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="mb-3"><i className="fa fa-chalkboard-teacher me-2" />Teaching Stats</h5>
              <div className="d-flex flex-wrap gap-3 mt-1">
                <span className="badge bg-primary">Bookings: {comprehensiveProfile.teaching_stats.total_bookings}</span>
                <span className="badge bg-primary">Hours: {comprehensiveProfile.teaching_stats.total_hours}</span>
                <span className="badge bg-primary">Avg Rating: {comprehensiveProfile.teaching_stats.avg_session_rating}</span>
              </div>
            </div>
          </div>
        )}
      </>
    )}
            {/* Expertise */}
      <div className="card mb-3">
        <div className="card-body">
          <h5 className="mb-3">Expertise</h5>
          {expertise?.specialization?.length > 0 ? (
            <div>
              {expertise.specialization.map((exp: string, idx: number) => (
                <span key={idx} className="badge bg-info me-2 mb-2">{exp}</span>
              ))}
            </div>
          ) : (
            <div className="text-muted d-flex align-items-center">
              <i className="fa fa-lightbulb me-2" />
              No expertise info available.
            </div>
          )}
          <div className="mt-2">
            <strong>Languages:</strong>{" "}
            {expertise?.languages?.map((lang: string, idx: number) => (
              <span key={idx} className="badge bg-secondary me-1">{lang}</span>
            ))}
          </div>
          {expertise?.experience_years > 0 && (
            <div className="mt-2">
              <strong>Experience:</strong> {expertise.experience_years} years
            </div>
          )}
          {expertise?.teaching_philosophy && expertise.teaching_philosophy.trim() && (
            <div className="mt-2">
              <strong>Teaching Philosophy:</strong> {expertise.teaching_philosophy}
            </div>
          )}
        </div>
      </div>
      {/* Education */}
      <div className="card mb-3">
        <div className="card-body">
          <h5 className="mb-3">Education & Certifications</h5>
          {education?.education?.length > 0 && education.education[0] !== "no" ? (
            <div className="mb-2">
              <strong>Education:</strong>{" "}
              {education.education.map((edu: string, idx: number) => (
                <span key={idx} className="badge bg-info me-1">{edu}</span>
              ))}
            </div>
          ) : (
            <div className="text-muted d-flex align-items-center">
              <i className="fa fa-graduation-cap me-2" />
              No education info available.
            </div>
          )}
          {education?.certifications?.length > 0 && education.certifications[0] !== "no" && (
            <div className="mb-2">
              <strong>Certifications:</strong>{" "}
              {education.certifications.map((cert: string, idx: number) => (
                <span key={idx} className="badge bg-success me-1">{cert}</span>
              ))}
            </div>
          )}
          {/* <div className="mb-2">
            <span className={`badge px-3 py-2 ${education?.is_verified ? 'bg-success' : 'bg-secondary'}`}>
              {education?.is_verified ? "Verified" : education?.verification_status || "Not Verified"}
            </span>
            {education?.verification_date && (
              <span className="ms-2 text-muted" style={{fontSize:'0.95rem'}}>
                <i className="fa fa-calendar-check me-1" />Verified on: {new Date(education.verification_date).toLocaleDateString()}
              </span>
            )}
          </div> */}
        </div>
      </div>
      {/* Reviews */}
      <div className="card mb-3">
        <div className="card-body">
          <h5 className="mb-3">Reviews</h5>
          {reviews?.reviews?.length > 0 ? (
            reviews.reviews.map((rev: any, idx: number) => (
              <div key={idx} className="mb-2">
                <strong>{rev.reviewer_name || 'Anonymous'}:</strong> {rev.comment}
                <span className="ms-2 text-warning">{rev.rating} <i className="fa fa-star" /></span>
              </div>
            ))
          ) : (
            <div className="text-muted d-flex align-items-center">
              <i className="fa fa-comment-dots me-2" />
              No reviews yet.
            </div>
          )}
          <div className="mt-2">
            <strong>Overall:</strong>{" "}
            <span className="text-warning">
              {Array.from({length: Math.round(reviews?.overall_stats?.average_rating || 0)}).map((_,i)=>(<i key={i} className="fa fa-star" />))}
              <span className="ms-1">{reviews?.overall_stats?.average_rating?.toFixed(1) || '0.0'}</span>
            </span>
            <span className="ms-2 text-muted">({reviews?.overall_stats?.total_reviews || 0} Reviews)</span>
          </div>
        </div>
      </div>

            </div>
            <div className="col-lg-4">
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
