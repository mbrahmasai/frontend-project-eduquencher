import React, { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaBook,
  FaDollarSign,
  FaHashtag,
} from "react-icons/fa";
import apiService from "../../../services/api/api.service";
import { useAuth } from "../../../context/AuthContext";

interface TutorBooking {
  id: string;
  booking_reference: string;
  subject: string;
  session_type: string;
  scheduled_at: string;
  duration_minutes: number;
  total_amount: string;
  currency: string;
  booking_status: string;
  session_topic: string;
  zoom_meeting_id: string;
  zoom_join_url: string;
  meeting_password: string;
}

const TutorBookings: React.FC = () => {
  const { idToken } = useAuth();
  const [bookings, setBookings] = useState<TutorBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (idToken) {
      fetchBookings();
    }
  }, [idToken]);

  const fetchBookings = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await apiService.getTutorBookings(idToken!);
      setBookings(res.data || []);
    } catch (err) {
      console.error("Failed to fetch tutor bookings", err);
      setError("Failed to fetch tutor bookings");
    } finally {
      setLoading(false);
    }
  };

  const getBadgeClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-success";
      case "pending":
      case "completed":
        return "bg-warning text-dark";
      case "cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  return (
    <div className="container py-2">
      {/* Heading */}
      <h3 className="fw-bold mb-2">Tutor Bookings</h3>

      {/* Loader */}
      {loading && (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-danger text-center">{error}</p>}

      {/* Empty State */}
      {!loading && !error && bookings.length === 0 && (
        <p className="text-center">No tutor bookings found.</p>
      )}

      {/* List */}
      {!loading &&
        !error &&
        bookings.length > 0 &&
        bookings.map((booking) => (
          <div
            key={booking.id}
            className="card mb-4 shadow-sm p-3 rounded-3"
            style={{ border: "1px solid #eee" }}
          >
            {/* Title + Status Badge */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">{booking.session_topic}</h5>
              <span
                className={`badge px-2 py-1 ${getBadgeClass(
                  booking.booking_status
                )}`}
              >
                {booking.booking_status}
              </span>
            </div>

            {/* Subject + Session Type */}
            <div className="d-flex gap-3 mb-3 flex-wrap">
              <div className="px-3 py-1 rounded-pill bg-light d-flex align-items-center gap-2">
                <FaBook className="text-primary" />
                <span>{booking.subject}</span>
              </div>
              <div className="px-3 py-1 rounded-pill bg-light d-flex align-items-center gap-2">
                <FaUsers className="text-success" />
                <span>{booking.session_type}</span>
              </div>
            </div>

            {/* Scheduled + Duration */}
            <div className="d-flex gap-4 mb-2 flex-wrap">
              <div className="d-flex align-items-center gap-2 text-muted">
                <FaCalendarAlt /> {new Date(booking.scheduled_at).toLocaleString()}
              </div>
              <div className="d-flex align-items-center gap-2 text-muted">
                <FaClock /> {booking.duration_minutes} mins
              </div>
            </div>

            {/* Booking Ref + Price */}
            {/* <div className="d-flex gap-4 flex-wrap">
              <div className="d-flex align-items-center gap-2">
                <FaHashtag className="text-secondary" /> {booking.booking_reference}
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaDollarSign className="text-warning" /> {booking.total_amount}{" "}
                {booking.currency}
              </div>

              <span
                className={`badge px-3 py-2 bg-success`}
                >
                  Join Now
                </span>
            </div> */}

            {/* Booking Ref + Price + Join Button */}
            <div className="d-flex justify-content-between align-items-center flex-wrap mt-2">
              <div className="d-flex gap-4 flex-wrap">
                <div className="d-flex align-items-center gap-2">
                  <FaHashtag className="text-secondary" /> {booking.booking_reference}
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaDollarSign className="text-warning" /> {booking.total_amount}{" "}
                  {booking.currency}
                </div>
              </div>

              {/* Join Now Button */}
              {booking.zoom_join_url && (
                <a
                  href={booking.zoom_join_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm px-3"
                >
                  Join Now
                </a>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default TutorBookings;