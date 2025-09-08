import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../../../core/common/Breadcrumb/breadcrumb'
import ImageWithBasePath from '../../../../core/common/imageWithBasePath'
import { Link } from 'react-router-dom'
import VideoModal from '../../../HomePages/home-one/section/videoModal'
import { all_routes } from '../../../router/all_routes'
import { useLocation } from "react-router-dom";

const SessionConfirmation = () => {

    const [showModal, setShowModal] = useState(false);
    const videoUrl = 'https://www.youtube.com/embed/1trvO6dqQUI';
    const location = useLocation();
    const { course } = (location.state as { course?: any }) || {};
    const [bookingStatus, setBookingStatus] = useState<"success" | "failure" | null>(null);
    const [bookingReference, setBookingReference] = useState<string | null>(null);

    const handleOpenModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false)

    const route = all_routes;

    useEffect(() => {
        if (location.state?.bookingStatus) {
            setBookingStatus(location.state.bookingStatus);
        }
        if (location.state?.bookingReference) {
            setBookingReference(location.state.bookingReference);
        }
    }, [location.state]);

    return (
        <>
            <Breadcrumb title='Session Confirmation' />

            <>
                <section className="course-details-two">
                    <div className="container">
                        {bookingStatus && (
                            <div
                                className={`container my-4 py-3 border rounded text-center ${
                                bookingStatus === "success" ? "bg-lightsuccess-gradient border-success" : "bg-lightdanger-gradient border-danger"
                                }`}
                            >
                                <div className="d-flex flex-column align-items-center">
                                <div className="mb-2">
                                    {bookingStatus === "success" ? (
                                    <i className="fa-solid fa-circle-check text-success fs-36"></i>
                                    ) : (
                                    <i className="fa-solid fa-circle-xmark text-danger fs-36"></i>
                                    )}
                                </div>
                                <h5 className="mb-1 fw-bold">
                                    {bookingStatus === "success" ? "Session Successfully Booked!" : "Booking Failed"}
                                </h5>
                                <p className="mb-0">
                                    {bookingStatus === "success"
                                    ? "Your seat has been confirmed and reserved."
                                    : "There was a problem booking your session. Please try again."}
                                </p>
                                {bookingStatus === "success" && (
                                    <p className="mb-0 mt-1 fs-14 text-muted">
                                    Confirmation Number: {bookingReference}
                                    </p>
                                )}
                                </div>
                            </div>
                        )}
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
                                            <h3 className="mb-2">{course?.title || 'Untitled Course'}</h3>
                                            <p className="fs-14 mb-3">
                                                {course?.description || 'This is a sample course description. It provides an overview of the course content and objectives.'}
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
                                                    {course?.duration_minutes || '10 hours'}
                                                </p>
                                                <p className="fw-medium d-flex align-items-center mb-0">
                                                    <ImageWithBasePath
                                                        className="me-2"
                                                        src="./assets/img/icons/people.svg"
                                                        alt="img"
                                                    />
                                                    {course?.min_participants || 0} students enrolled
                                                </p>
                                                <span className="badge badge-sm rounded-pill bg-warning fs-12">
                                                    {course?.subject || 'Web Development'}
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
                                                            <Link to={route.instructorDetails}>{course?.tutorProfile?.display_name ||  course?.tutorProfile?.email}</Link>
                                                        </h5>
                                                        <p className="fs-14">Instructor</p>
                                                    </div>
                                                </div>
                                                <div className="d-flex mt-sm-0 mt-2 align-items-center">
                                                    {[...Array(5)].map((_, index) => {
                                                        const rating = parseFloat(course?.tutorReviews?.average_rating ?? "0") || 0;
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
                                                        <span className="text-gray-9">{(parseFloat(course?.tutorReviews?.average_rating ?? "0") || 0).toFixed(1)}</span> ({course?.tutorReviews?.total_reviews}){" "}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>

        </>
    )
}

export default SessionConfirmation