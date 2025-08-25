import React, { useEffect, useState } from 'react'
import apiService from '../../../services/api/api.service'
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../../router/all_routes';

function Browsetutor() {
    const { user } = useAuth();
    const [tutors, setTutors] = useState<any[]>([]);
    const navigate = useNavigate();
    useEffect(() => {
        const fetchTutors = async () => {
            try {
                const availableTutors = await apiService.getAvailableTutors();
                setTutors(availableTutors.data);
            } catch (error) {
                console.error('Error fetching available tutors:', error);
            }
        };
        fetchTutors();
    }, []);

    const handleBookSlot = (slot: any) => {
        // Implement booking logic here
        console.log('Booking slot:', slot);
        if (user?.emailVerified) {
            // Proceed with booking
            navigate(all_routes.instructorGrid);
        } else {
            // Redirect to login or show a message
            navigate(all_routes.login);
        }
    };

    return (
        <div className="container py-4">
            {/* <h1 className="mb-4">Browse Tutor Availability</h1> */}
            <div className="row g-4">
                {tutors && tutors.length > 0 ? tutors.map((slot) => (
                    <div className="col-md-6 col-lg-4" key={slot.slotId}>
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
                                {/* Add a button or link to book if needed */}
                                <button className="btn btn-primary mt-auto"
                                onClick={() => handleBookSlot(slot)}>Book Slot</button>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="col-12">
                        <div className="alert alert-info">No tutors available at the moment.</div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Browsetutor
