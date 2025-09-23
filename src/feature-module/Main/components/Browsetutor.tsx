import React, { useEffect, useState } from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import apiService from '../../../services/api/api.service'
import { useAuth } from '../../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

interface BrowsetutorProps { title?: string }


function Browsetutor({ title }: BrowsetutorProps) {
    const { user } = useAuth();
    const [tutors, setTutors] = useState<any[]>([]);
    const navigate = useNavigate();
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const selectedSubject = params.get('subject');

    useEffect(() => {
        const fetchTutors = async () => {
        try {
            const availableTutors = await apiService.getAvailableTutors();

            const uniqueTutors = Object.values(
            availableTutors.data.reduce((acc: any, slot: any) => {
                if (!acc[slot.tutorId]) {
                acc[slot.tutorId] = {
                    tutorId: slot.tutorId,
                    name: slot.name,
                    subject: slot.subject,
                    photoUrl: slot.photoUrl,
                    rating: slot.rating,
                    totalReviews: slot.totalReviews,
                    hourlyRate: slot.hourlyRate,
                    currency: slot.currency,
                };
                }
                return acc;
            }, {})
            );

            setTutors(uniqueTutors);
        } catch (error) {
            console.error("Error fetching available tutors:", error);
        }
        };
        fetchTutors();
        }, []);

    // If subject is selected, filter; otherwise show all
    const tutorsToShow = selectedSubject
        ? tutors.filter(slot =>
            slot.subject &&
            slot.subject.toLowerCase().includes(selectedSubject.toLowerCase())
        )
        : tutors;

    const handleBookSlot = (slot: any) => {
        // Implement booking logic here
        console.log('Booking slot:', slot);
        if (user) {
            // Proceed with booking
            navigate(all_routes.instructorDetails.replace(':id', slot.tutorId));
        } else {
            // Redirect to login or show a message
            navigate(all_routes.login);
        }
    };

    return (
        <div className="container py-4">

            {title && <h2 className="mb-4 text-center">{title}</h2>}

            {tutorsToShow && tutorsToShow.length > 0 ? (
                <Slider
                    dots={true}
                    infinite={false}
                    speed={500}
                    slidesToShow={3}
                    slidesToScroll={1}
                    responsive={[{ breakpoint: 992, settings: { slidesToShow: 2 } }, { breakpoint: 576, settings: { slidesToShow: 1 } }]}
                >
                    {tutorsToShow.map((slot) => (
                        <div key={slot.slotId}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body d-flex flex-column">
                                    <div className="d-flex align-items-center mb-3">
                                        <img
                                            src={slot.photoUrl || "/assets/images/default-avatar.png"}
                                            alt={slot.name}
                                            className="rounded-circle me-3"
                                            width={56}
                                            height={56}
                                        />
                                        <div>
                                            <h5 className="mb-0">{slot.name}</h5>
                                            <small className="text-muted">{slot.subject}</small>
                                        </div>
                                    </div>
                                    <div className="mb-2">
                                        <strong>Time:</strong>
                                        <br />
                                        {new Date(slot.start_time).toLocaleString()} - {new Date(slot.end_time).toLocaleTimeString()}
                                    </div>
                                    <div className="mb-2">
                                        <strong>Rating:</strong> {slot.rating} ⭐ ({slot.totalReviews} reviews)
                                    </div>
                                    <div className="mb-2">
                                        <strong>Rate:</strong> {slot.currency} {slot.hourlyRate}/hr
                                    </div>
                                    <button className="btn bg-primary mt-auto"
                                        onClick={() => handleBookSlot(slot)}>Book Slot</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            ) : (
                <div className="alert alert-info">No tutors available at the moment.</div>
            )}
        </div>
    )
}

export default Browsetutor
