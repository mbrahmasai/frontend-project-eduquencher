import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from "react-router-dom";
import Breadcrumb from '../../../../core/common/Breadcrumb/breadcrumb'
import ImageWithBasePath from '../../../../core/common/imageWithBasePath'
import { Link } from 'react-router-dom'
import VideoModal from '../../../HomePages/home-one/section/videoModal'
import { all_routes } from '../../../router/all_routes'
import { useLocation } from "react-router-dom";
import apiService from '../../../../services/api/api.service'
import { useAuth } from '../../../../context/AuthContext'
import StripePaymentPage from '../../../Payments/StripePaymentPage';

const stripeKey: string | undefined = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;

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

interface PaymentBreakdownProps {
  breakdown: string[];
}

const SessionDetails = () => {
    const { idToken } = useAuth();
    const [showModal, setShowModal] = useState(false);
    const videoUrl = 'https://www.youtube.com/embed/1trvO6dqQUI';
    const location = useLocation();
    const { session } = (location.state as { session?: Session }) || {};
    const [sessionCost, setSessionCost] = useState<any>(null);
    const [tutorProfile, setTutorProfile] = useState<any>(null);
    const [coupon, setCoupon] = useState("");
    const [couponApplied, setCouponApplied] = useState(false);
    const [loadingCoupon, setLoadingCoupon] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
    const [loadingEnroll, setLoadingEnroll] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

  useEffect(() => {
    if (session?.tutor?.id && idToken) {
        fetchTutorProfile(session.tutor.id, idToken);
    }
    if (session?.sessionId && idToken) { 
        fetchGroupSessionCost(session.sessionId, null, idToken);
    }
    }, [session?.tutor?.id, session?.sessionId, idToken]);

  const fetchTutorProfile = async (tutorId: string, token: string) => {
    try {
      console.log("Fetching tutor profile");
      const res = await apiService.getTutorProfileById(tutorId, token ?? "");
      if (res?.success && res.data?.profile) {
        setTutorProfile(res.data.profile);
      }
    } catch (err) {
      console.error("Failed to fetch tutor profile", err);
    }
  };

  const fetchGroupSessionCost = async (sessionId: string, coupon: string | null, token: string) => {
    try {
        const res = await apiService.calculateGroupSessionCost(
        sessionId,
        1,       // participants
        true,    // useCredits
        10,      // creditsToUse
        coupon,
        token
        );
        if (res?.success) {
            setSessionCost(res.data);
            return { success: true };
        }
        return { success: false };
    } catch (err) {
        console.error("Failed to fetch group session cost", err);
        return { success: false };
    }
  };

  const handleApplyCoupon = async () => {
    if (!coupon.trim()) return;
    setLoadingCoupon(true);
    setError("");

    try {
        const result = await fetchGroupSessionCost(session!.sessionId, coupon.trim(), idToken ?? "");
        if (result.success) {
            setCouponApplied(true);
        } else {
            setError("Invalid or expired coupon");
        }
    } catch (err: any) {
      setError("Invalid or expired coupon");
    } finally {
      setLoadingCoupon(false);
    }
  };

  
const handleEnrollNow = async () => {
  try {
    setLoadingEnroll(true);
    // console.log("Enrolling in session:", stripeKey);
    const response = await apiService.createGroupSessionPaymentIntent(
      session!.sessionId,
      false,
      0,
      idToken ?? ""
    );

    if (response?.success) {
      const data = response.data;
      const { payment_required, client_secret, payment_intent_id } = data;
      
        if (payment_required) {
            setClientSecret(client_secret);
            setPaymentIntentId(payment_intent_id);
            setShowPayment(true);
            navigate(all_routes.stripeCheckout, {
              state: {
                session,
                clientSecret,
                totalAmount: data.amount,
                currency: data.currency,
                paymentIntentId,
                metadata: data.metadata
              }
            });
        } else {
            navigate(route.sessionConfirmation, {
            state: { bookingStatus: "success", course: session },
            });
        }
    }
  } catch (err) {
    console.error("Enrollment failed", err);
    setError("Something went wrong. Please try again.");
  } finally {
    setLoadingEnroll(false);
  }
};


const onPaymentSuccess = async () => {
  try {
    const response = await apiService.confirmGroupSessionPayment(
      paymentIntentId ?? "",
      session!.sessionId,
      "",
      "",
      false,
      0,
      idToken ?? ""
    );

    if (response.success) {
      navigate(route.sessionConfirmation, {
        state: {
          bookingStatus: "success",
          bookingReference: response.data.booking.booking_reference,
          course: session
        }
      });
    } else {
      navigate(route.sessionConfirmation, {
        state: {
          bookingStatus: "failure",
          bookingReference: response.booking_reference || null,
          course: session
        }
      });
    }
  } catch (err) {
    console.error("Payment confirmation error:", err);
    navigate(route.sessionConfirmation, {
      state: {
        bookingStatus: "failure",
        bookingReference: null,
        course: session
      }
    });
  }
};

  const PaymentBreakdown: React.FC<PaymentBreakdownProps> = ({ breakdown }) => {
    const [show, setShow] = useState(false);
    const [position, setPosition] = useState<"left" | "right">("left");
    const iconRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (show && iconRef.current) {
        const iconRect = iconRef.current.getBoundingClientRect();
        const popupWidth = 260; // estimated width of the card
        const spaceRight = window.innerWidth - iconRect.right;
        const spaceLeft = iconRect.left;

        if (spaceRight < popupWidth && spaceLeft >= popupWidth) {
            setPosition("right");
        } else {
            setPosition("left");
        }
        }
    }, [show]);

    return (
        <div
        className="position-relative d-inline-block"
        ref={iconRef}
        style={{ verticalAlign: "middle" }}
        >
        <i
            className="ti ti-info-circle ms-2 text-muted fs-20"
            style={{ cursor: "pointer" }}
            onClick={() => setShow(!show)}
        />
        {show && (
            <div
            className="card shadow-lg p-3 position-absolute"
            style={{
                top: "30px",
                left: position === "left" ? "0" : "auto",
                right: position === "right" ? "0" : "auto",
                minWidth: "250px",
                zIndex: 9999,
                fontSize: "14px",
                whiteSpace: "normal"
            }}
            >
            <h6 className="mb-2">Payment Breakdown</h6>
            <ul className="mb-0">
                {breakdown?.map((line, idx) => (
                <li key={idx}>{line}</li>
                ))}
            </ul>
            <div className="text-end mt-2">
                <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setShow(false)}
                >
                Close
                </button>
            </div>
            </div>
        )}
        </div>
    );
    };

    const handleOpenModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const route = all_routes;

    return (
        <>
            <Breadcrumb title='Session Details' />

            <>
                {/* Session detail */}
                <section className="course-details-two">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="card bg-light">
                                    <div className="card-body d-lg-flex align-items-center">
                                        <div className="position-relative">
                                            <Link
                                                to="#"
                                                id="openVideoBtn"
                                                onClick={handleOpenModal}
                                            >
                                                <ImageWithBasePath
                                                    className="img-fluid rounded-2"
                                                    src="assets/img/course/video-bg.jpg"
                                                    alt="img"
                                                />
                                                <div className="play-icon">
                                                    <i className="ti ti-player-play-filled fs-28" />
                                                </div>
                                            </Link>
                                        </div>
                                        <div id="videoModal">
                                            <div className="modal-content1">
                                                <span className="close-btn" id="closeModal">
                                                    ×
                                                </span>
                                                <VideoModal show={showModal} handleClose={handleCloseModal} videoUrl={videoUrl} />
                                            </div>
                                        </div>
                                        <div className="w-100 ps-lg-4">
                                            <h3 className="mb-2">{session?.title || 'Untitled Course'}</h3>
                                            <p className="fs-14 mb-3">
                                                {session?.description || 'This is a sample course description. It provides an overview of the course content and objectives.'}
                                            </p>
                                            <div className="d-flex align-items-center gap-2 gap-sm-3 gap-xl-4 flex-wrap my-3 my-sm-0">
                                                <p className="fw-medium d-flex align-items-center mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/book.svg"
                                                        alt="img"
                                                    />
                                                    12+ Lesson
                                                </p>
                                                <p className="fw-medium d-flex align-items-center mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/timer-start.svg"
                                                        alt="img"
                                                    />
                                                    {session?.duration_minutes || '10 hours'}
                                                </p>
                                                <p className="fw-medium d-flex align-items-center mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/people.svg"
                                                        alt="img"
                                                    />
                                                    {(session?.current_participants ?? 0)} students enrolled
                                                </p>
                                                <span className="badge badge-sm rounded-pill bg-warning fs-12">
                                                    {session?.subject || 'Web Development'}
                                                </span>
                                            </div>
                                            <div className="d-sm-flex align-items-center justify-content-sm-between mt-3">
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar avatar-lg">
                                                        <ImageWithBasePath
                                                            className="rounded-circle"
                                                            src="./assets/img/avatar/avatar10.jpg"
                                                            alt="img"
                                                        />
                                                    </div>
                                                    <div className="ms-2">
                                                        <h5 className="fs-18 fw-semibold">
                                                            <Link to={route.instructorDetails}>{session?.tutor?.name || 'Instructor'}</Link>
                                                        </h5>
                                                        <p className="fs-14">Instructor</p>
                                                    </div>
                                                </div>
                                                <div className="d-flex mt-sm-0 mt-2 align-items-center">
                                                    {[...Array(5)].map((_, index) => {
                                                        const rating = session?.tutorReviews?.average_rating ?? 0;
                                                        let starClass = "fa-regular fa-star"; // empty star

                                                        if (rating >= index + 1) {
                                                        starClass = "fa-solid fa-star"; // full star
                                                        } else if (rating >= index + 0.5) {
                                                        starClass = "fa-solid fa-star-half-stroke"; // half star
                                                        }

                                                        return (
                                                        <i
                                                            key={index}
                                                            className={`${starClass} me-1 ${starClass !== "fa-regular fa-star" ? "text-warning" : "text-muted"}`}
                                                        />
                                                        );
                                                    })}
                                                    <p className=" fs-14">
                                                        <span className="text-gray-9">{(session?.tutorReviews?.average_rating ?? 0).toFixed(1)}</span> ({session?.tutorReviews?.total_reviews}){" "}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row mt-4">
                            <div className="col-lg-8">
                                <div>
                                    <ImageWithBasePath
                                        src="assets/img/course/course-details-two-2.jpg"
                                        alt="img"
                                        className="img-fluid mb-4"
                                    />
                                </div>
                                <div className="course-page-content pt-0">
                                    <div className="card mb-4">
                                        <div className="card-body">
                                            <h5 className="mb-3">Overview</h5>
                                            <h6 className="mb-2">Course Description</h6>
                                            <p>
                                                {session?.description || 'No description available.'}{" "}
                                            </p>
                                            <h6 className="mb-2">What you'll learn</h6>
                                            <ul className="custom-list mb-3">
                                                {session?.learning_objectives?.map((objective: string, index: number) => (
                                                    <li className="list-item" key={index}>
                                                    {objective}
                                                    </li>
                                                ))}
                                            </ul>
                                            <h6 className="mb-2">Requirements</h6>
                                            <ul className="custom-list mb-0">
                                                <li className="list-item">
                                                    {session?.prerequisites || 'No specific requirements.'}
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="card mb-4">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between flex-wrap">
                                                <h5 className="subs-title mb-2 mb-sm-3">Course Content</h5>
                                                <h6 className="fs-16 fw-medium text-gray-7 mb-3">
                                                    92 Lectures <span className="text-secondary">10:56:11</span>
                                                </h6>
                                            </div>
                                            <div
                                                className="accordion accordion-customicon1 accordions-items-seperate p-0"
                                                id="accordioncustomicon1Example"
                                            >
                                                <div className="accordion-item" data-aos="fade-up">
                                                    <h2 className="accordion-header" id="headingcustomicon1One">
                                                        <button
                                                            className="accordion-button collapsed"
                                                            type="button"
                                                            data-bs-toggle="collapse"
                                                            data-bs-target="#collapsecustomicon1One"
                                                            aria-expanded="false"
                                                            aria-controls="collapsecustomicon1One"
                                                        >
                                                            Getting Started{" "}
                                                            <i className="fa-solid fa-chevron-down" />
                                                        </button>
                                                    </h2>
                                                    <div
                                                        id="collapsecustomicon1One"
                                                        className="accordion-collapse collapse"
                                                        aria-labelledby="headingcustomicon1One"
                                                        data-bs-parent="#accordioncustomicon1Example"
                                                    >
                                                        <div className="accordion-body p-0">
                                                            <ul>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.1 Introduction to the User Experience
                                                                        Course
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.2 Exercise: Your first design challenge
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.3 How to solve the previous exercise
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.4 Find out why smart objects are amazing
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.5 How to use text layers effectively
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="accordion-item"
                                                    data-aos="fade-up"
                                                    data-aos-delay={250}
                                                >
                                                    <h2 className="accordion-header" id="headingcustomicon1Two">
                                                        <button
                                                            className="accordion-button collapsed"
                                                            type="button"
                                                            data-bs-toggle="collapse"
                                                            data-bs-target="#collapsecustomicon1Two"
                                                            aria-expanded="false"
                                                            aria-controls="collapsecustomicon1Two"
                                                        >
                                                            The Brief
                                                            <i className="fa-solid fa-chevron-down" />
                                                        </button>
                                                    </h2>
                                                    <div
                                                        id="collapsecustomicon1Two"
                                                        className="accordion-collapse collapse"
                                                        aria-labelledby="headingcustomicon1Two"
                                                        data-bs-parent="#accordioncustomicon1Example"
                                                    >
                                                        <div className="accordion-body p-0">
                                                            <ul>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.1 Introduction to the User Experience
                                                                        Course
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.2 Exercise: Your first design challenge
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.3 How to solve the previous exercise
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.4 Find out why smart objects are amazing
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.5 How to use text layers effectively
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="accordion-item"
                                                    data-aos="fade-up"
                                                    data-aos-delay={300}
                                                >
                                                    <h2
                                                        className="accordion-header"
                                                        id="headingcustomicon1Three"
                                                    >
                                                        <button
                                                            className="accordion-button collapsed"
                                                            type="button"
                                                            data-bs-toggle="collapse"
                                                            data-bs-target="#collapsecustomicon1Three"
                                                            aria-expanded="false"
                                                            aria-controls="collapsecustomicon1Three"
                                                        >
                                                            Wireframing Low Fidelity
                                                            <i className="fa-solid fa-chevron-down" />
                                                        </button>
                                                    </h2>
                                                    <div
                                                        id="collapsecustomicon1Three"
                                                        className="accordion-collapse collapse"
                                                        aria-labelledby="headingcustomicon1Three"
                                                        data-bs-parent="#accordioncustomicon1Example"
                                                    >
                                                        <div className="accordion-body p-0">
                                                            <ul>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.1 Introduction to the User Experience
                                                                        Course
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.2 Exercise: Your first design challenge
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.3 How to solve the previous exercise
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.4 Find out why smart objects are amazing
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.5 How to use text layers effectively
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="accordion-item mb-0"
                                                    data-aos="fade-up"
                                                    data-aos-delay={350}
                                                >
                                                    <h2
                                                        className="accordion-header"
                                                        id="headingcustomicon1Four"
                                                    >
                                                        <button
                                                            className="accordion-button collapsed"
                                                            type="button"
                                                            data-bs-toggle="collapse"
                                                            data-bs-target="#collapsecustomicon1Four"
                                                            aria-expanded="false"
                                                            aria-controls="collapsecustomicon1Four"
                                                        >
                                                            Type, Color &amp; Icon Introduction
                                                            <i className="fa-solid fa-chevron-down" />
                                                        </button>
                                                    </h2>
                                                    <div
                                                        id="collapsecustomicon1Four"
                                                        className="accordion-collapse collapse"
                                                        aria-labelledby="headingcustomicon1Four"
                                                        data-bs-parent="#accordioncustomicon1Example"
                                                    >
                                                        <div className="accordion-body p-0">
                                                            <ul>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.1 Introduction to the User Experience
                                                                        Course
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.2 Exercise: Your first design challenge
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.3 How to solve the previous exercise
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.4 Find out why smart objects are amazing
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                                <li className="p-4 px-3 pb-0 d-flex justify-content-between">
                                                                    <p className="mb-0">
                                                                        <ImageWithBasePath
                                                                            className="me-2"
                                                                            src="./assets/img/icons/play.svg"
                                                                            alt="img"
                                                                        />
                                                                        Lecture1.5 How to use text layers effectively
                                                                    </p>
                                                                    <div className="d-flex gap-xl-5 gap-3">
                                                                        <Link to="#" className="preview-link">
                                                                            Preview
                                                                        </Link>
                                                                        <p className="mb-0">02:53</p>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card mb-4">
                                        <div className="card-body">
                                            <h5 className="subs-title mb-4">About the instructor</h5>
                                            <div className="d-flex align-items-center justify-content-between mt-4 gap-2 flex-wrap">
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar avatar-lg">
                                                        <ImageWithBasePath
                                                            className="rounded-circle"
                                                            src="./assets/img/avatar/avatar10.jpg"
                                                            alt="img"
                                                        />
                                                    </div>
                                                    <div className="ms-2">
                                                        <Link to={route.instructorDetails} className="name-link">
                                                            {session?.tutor?.name || 'Instructor Name'}
                                                        </Link>
                                                        <p className="mb-0 fs-14">{tutorProfile?.title || 'No Title'}</p>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    {[...Array(5)].map((_, index) => {
                                                        const rating = session?.tutorReviews?.average_rating ?? 0;
                                                        let starClass = "fa-regular fa-star"; // empty star

                                                        if (rating >= index + 1) {
                                                        starClass = "fa-solid fa-star"; // full star
                                                        } else if (rating >= index + 0.5) {
                                                        starClass = "fa-solid fa-star-half-stroke"; // half star
                                                        }

                                                        return (
                                                        <i
                                                            key={index}
                                                            className={`${starClass} me-1 ${starClass !== "fa-regular fa-star" ? "text-warning" : "text-muted"}`}
                                                        />
                                                        );
                                                    })}
                                                    <p className="mb-0 fs-14 ms-1">{(session?.tutorReviews?.average_rating || 0).toFixed(1)}</p>
                                                </div>
                                            </div>
                                            <div className="course-info align-items-center d-flex gap-2 gap-xl-3 mt-3 mb-3 flex-wrap">
                                                <p className="fw-medium d-flex align-items-center fs-14 mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/play2.svg"
                                                        alt="img"
                                                    />
                                                    {tutorProfile?.total_sessions} Sessions
                                                </p>
                                                {/* <p className="fw-medium d-flex align-items-center fs-14 mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/book2.svg"
                                                        alt="img"
                                                    />
                                                    12+ Lesson
                                                </p> */}
                                                <p className="fw-medium d-flex align-items-center fs-14 mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/timer-start2.svg"
                                                        alt="img"
                                                    />
                                                    {tutorProfile?.total_hours_taught} Hours
                                                </p>
                                                {/* <p className="fw-medium d-flex align-items-center fs-14 mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/people.svg"
                                                        alt="img"
                                                    />
                                                    270,866 students enrolled
                                                </p> */}
                                            </div>
                                            <p>
                                                {tutorProfile?.bio}
                                            </p>
                                            <h6 className="fs-16 mb-2">Skills:</h6>
                                            <p className="mb-2">
                                            {tutorProfile?.specialization?.length
                                                ? tutorProfile.specialization.join(", ") + ", and much more."
                                                : "No skills listed."}
                                            </p>
                                            <h6 className="fs-16 mb-2">Available for:</h6>
                                            <ol className="ordered-list">
                                                <li className="list-items">{tutorProfile?.timezone}</li>
                                            </ol>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-body">
                                            <h5 className="subs-title mb-3">Post A comment</h5>
                                            <form className="course-details-form">
                                                <div className="row">
                                                    <div className="col-sm-6">
                                                        <div className="mb-3">
                                                            <label className="form-label">Name</label>
                                                            <input className="form-control" type="text" />
                                                        </div>
                                                    </div>
                                                    <div className="col-sm-6">
                                                        <div className="mb-3">
                                                            <label className="form-label">Email</label>
                                                            <input className="form-control" type="email" />
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <div className="mb-3">
                                                            <label className="form-label">Subject</label>
                                                            <input className="form-control" type="text" />
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <div className="mb-3">
                                                            <label className="form-label">Comments</label>
                                                            <textarea className="form-control" defaultValue={""} />
                                                        </div>
                                                    </div>
                                                    <div className="col-12">
                                                        <button type="submit" className="btn post-btn">
                                                            Submit
                                                        </button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="course-sidebar-sec mt-0">
                                    <div className="card mb-4">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-center mb-4">
                                                <div className="d-flex align-items-center">
                                                    <h2 className="text-success fs-30 mb-0">
                                                    {sessionCost?.cost_breakdown?.currency || 'USD'}{" "}
                                                    {sessionCost?.cost_breakdown?.total_amount?.toFixed(2) || 'FREE'}
                                                    </h2>
                                                    {sessionCost?.payment_summary?.breakdown_text?.length > 0 && (
                                                        <PaymentBreakdown breakdown={sessionCost.payment_summary.breakdown_text} />
                                                    )}
                                                </div>
                                            </div>
                                            
                                            {/* Coupon Section */}
                                            <div className="mb-3">
                                                <div className="discount-input-group">
                                                    <input
                                                        type="text"
                                                        placeholder="Enter Coupon"
                                                        value={coupon}
                                                        onChange={(e) => setCoupon(e.target.value)}
                                                        disabled={loadingCoupon ||couponApplied}
                                                    />
                                                    <button
                                                        onClick={handleApplyCoupon}
                                                        disabled={!coupon || couponApplied || loadingCoupon}
                                                    >
                                                        {loadingCoupon ? "Applying..." : "Apply"}
                                                    </button>
                                                    </div>
                                                {error && <div className="text-danger mt-1">{error}</div>}
                                                {couponApplied && (
                                                    <div className="text-success mt-1">
                                                    Coupon applied successfully!
                                                    </div>
                                                )}
                                            </div>

                                            <div className="d-flex justify-content-between gap-3 wishlist-btns">
                                            <Link className="btn d-flex btn-wish" to={route.studentWishlist}>
                                                <i className="isax isax-heart me-1 fs-18" />
                                                Add to Wishlist
                                            </Link>
                                            <Link className="btn d-flex btn-wish" to="#">
                                                <i className="ti ti-share me-1 fs-18" />
                                                Share
                                            </Link>
                                            </div>
                                            <button
                                                className="btn btn-primary w-100 mt-3 btn-enroll"
                                                onClick={handleEnrollNow}
                                                disabled={!sessionCost?.booking_info?.can_book || loadingEnroll}
                                            >
                                                {loadingEnroll ? "Processing..." : "Enroll Now"}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="card mb-4">
                                        <div className="card-body">
                                            <h5 className="subs-title mb-4">Includes</h5>
                                            <p className="mb-3">
                                                <ImageWithBasePath
                                                    className="me-2"
                                                    src="./assets/img/icons/play.svg"
                                                    alt="img"
                                                />
                                                11 hours on-demand video
                                            </p>
                                            <p className="mb-3">
                                                <ImageWithBasePath
                                                    className="me-2"
                                                    src="./assets/img/icons/import.svg"
                                                    alt="img"
                                                />
                                                69 downloadable resources
                                            </p>
                                            <p className="mb-3">
                                                <ImageWithBasePath
                                                    className="me-2"
                                                    src="./assets/img/icons/key.svg"
                                                    alt="img"
                                                />
                                                Full lifetime access
                                            </p>
                                            <p className="mb-3">
                                                <ImageWithBasePath
                                                    className="me-2"
                                                    src="./assets/img/icons/monitor-mobbile.svg"
                                                    alt="img"
                                                />
                                                Access on mobile and TV
                                            </p>
                                            <p className="mb-3">
                                                <ImageWithBasePath
                                                    className="me-2"
                                                    src="./assets/img/icons/cloud-lightning.svg"
                                                    alt="img"
                                                />
                                                Assignments
                                            </p>
                                            <p className="mb-0">
                                                <ImageWithBasePath
                                                    className="me-2"
                                                    src="./assets/img/icons/teacher.svg"
                                                    alt="img"
                                                />
                                                Certificate of Completion
                                            </p>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-body cou-features">
                                            <h5 className="subs-title">Course Features</h5>
                                            <ul>
                                                <li>
                                                    <p className="mb-0">
                                                        <ImageWithBasePath
                                                            className="me-2"
                                                            src="./assets/img/icons/people2.svg"
                                                            alt="img"
                                                        />
                                                        Enrolled: {(session?.current_participants ?? 0)} students
                                                    </p>
                                                </li>
                                                <li>
                                                    <p className="mb-0">
                                                        <ImageWithBasePath
                                                            className="me-2"
                                                            src="./assets/img/icons/timer-start3.svg"
                                                            alt="img"
                                                        />
                                                        Duration: {session?.duration_minutes || 0} minutes
                                                    </p>
                                                </li>
                                                <li>
                                                    <p className="mb-0">
                                                        <ImageWithBasePath
                                                            className="me-2"
                                                            src="./assets/img/icons/note.svg"
                                                            alt="img"
                                                        />
                                                        Chapters: 15
                                                    </p>
                                                </li>
                                                <li>
                                                    <p className="mb-0">
                                                        <ImageWithBasePath
                                                            className="me-2"
                                                            src="./assets/img/icons/play3.svg"
                                                            alt="img"
                                                        />
                                                        Video: 12 hours
                                                    </p>
                                                </li>
                                                <li>
                                                    <p className="mb-0">
                                                        <ImageWithBasePath
                                                            className="me-2"
                                                            src="./assets/img/icons/chart.svg"
                                                            alt="img"
                                                        />
                                                        Level: {session?.difficulty_level || 'Beginner'}
                                                    </p>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* /session detail */}
            </>
            {showPayment && (
                <div
                    className="modal fade show"
                    style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                        <h5 className="modal-title">Complete Your Payment</h5>
                        <button type="button" className="btn-close" onClick={() => setShowPayment(false)}></button>
                        </div>
                        <div className="modal-body">
                        <StripePaymentPage
                            // clientSecret={clientSecret ?? ""}
                            // onPaymentSuccess={onPaymentSuccess}
                        />
                        </div>
                    </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default SessionDetails