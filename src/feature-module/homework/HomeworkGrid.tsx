
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../router/all_routes";
import apiService from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";
import { 
  HomeworkPackage, 
  HomeworkBooking, 
  CreateHomeworkBookingRequest 
} from "../../types/homework.types";

// Types for the API response
interface Slot {
  id: string;
  room_type: string;
  room_name: string;
  tutor_id: string;
  slot_date: string;
  start_time: string;
  end_time: string;
  duration_hours: string;
  timezone: string;
  max_students: number;
  current_bookings: number;
  is_available: boolean;
  is_recurring: boolean;
  recurring_pattern: string | null;
  zoom_meeting_id: string;
  zoom_password: string;
  session_description: string;
  created_at: string;
  updated_at: string;
  available_spots: number;
}

const HomeworkGrid = () => {
  const { idToken } = useAuth();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [allSlots, setAllSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [packages, setPackages] = useState<HomeworkPackage[]>([]);
  const [myBookings, setMyBookings] = useState<HomeworkBooking[]>([]);
  const [packagesLoading, setPackagesLoading] = useState(false);
  
  // Booking modal states
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // Slot booking form - simplified to just student notes
  const [studentNotes, setStudentNotes] = useState<string>('');
  
  // Filter states
  const [filters, setFilters] = useState({
    start_time: '',
    room_type: ''
  });
  
  const [meta, setMeta] = useState({ page: 1, limit: 12, total: 0 });
  const route = all_routes;

  // Available room types
  const roomTypes = ['math', 'science', 'english', 'history', 'physics', 'chemistry', 'biology'];
  const gradeLevels = ['elementary', 'middle', 'high', 'college'];
  const subjects = ['math', 'english', 'science', 'history', 'sat_act', 'other'];
  const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      start_time: '',
      room_type: ''
    });
    setSlots(allSlots);
    setMeta({ page: 1, limit: 12, total: allSlots.length });
  };

useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Get available slots
        const availableRes = await apiService.getAvailableSlots();
        const availableSlots = Array.isArray(availableRes?.slots) ? availableRes.slots : [];
        console.log('Available Slots:', availableSlots);

        setAllSlots(availableSlots);
        setSlots(availableSlots);
        setMeta({ page: 1, limit: 12, total: availableSlots.length });

        // Fetch packages for booking modal
        if (idToken) {
          setPackagesLoading(true);
          try {
            const packagesRes = await apiService.getHomeworkPackages();
            const packages = Array.isArray(packagesRes?.data) ? packagesRes.data : [];
            setPackages(packages);

            // Fetch user's bookings
            const bookingsRes = await apiService.getMyHomeworkBookings(idToken);
            const bookings = Array.isArray(bookingsRes?.bookings) ? bookingsRes.bookings : [];
            setMyBookings(bookings);
          } catch (error) {
            console.error('Failed to fetch packages/bookings:', error);
          } finally {
            setPackagesLoading(false);
          }
        }
      } catch (error) {
        console.error('Failed to fetch available slots:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [idToken]);

  // Apply filters when filter values change
  useEffect(() => {
    const applyFiltersEffect = () => {
      let filtered = [...allSlots];

      // Filter by date
      if (filters.start_time) {
        const selectedDate = new Date(filters.start_time).toDateString();
        filtered = filtered.filter(slot => {
          const slotDate = new Date(slot.slot_date).toDateString();
          return slotDate === selectedDate;
        });
      }

      // Filter by room type
      if (filters.room_type) {
        filtered = filtered.filter(slot => 
          slot.room_type.toLowerCase() === filters.room_type.toLowerCase()
        );
      }

      setSlots(filtered);
      setMeta({ page: 1, limit: 12, total: filtered.length });
    };

    applyFiltersEffect();
  }, [filters, allSlots]);

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${period}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getRoomTypeIcon = (roomType: string) => {
    switch (roomType.toLowerCase()) {
      case 'math':
        return 'fa-calculator';
      case 'science':
        return 'fa-microscope';
      case 'english':
        return 'fa-book-open';
      case 'history':
        return 'fa-landmark';
      case 'physics':
        return 'fa-atom';
      case 'chemistry':
        return 'fa-flask';
      case 'biology':
        return 'fa-dna';
      default:
        return 'fa-chalkboard-teacher';
    }
  };

  const getRoomTypeColor = (roomType: string) => {
    return 'text-primary';
  };


  const handleBookingSlot = (slot: Slot) => {
    setSelectedSlot(slot);
    setStudentNotes(''); // Reset notes
    setShowBookingModal(true);
  };

  const handleSlotBookingSubmit = async () => {
    if (!idToken) {
      alert('Please log in to book a slot');
      return;
    }

    if (!selectedSlot) {
      alert('No slot selected');
      return;
    }

    // Check if user has any homework booking to use for slot booking
    if (myBookings.length === 0) {
      alert('You need to purchase a homework package first to book slots.');
      return;
    }

    // Find a booking with remaining sessions
    const availableBooking = myBookings.find((booking: any) => 
      (booking.status === 'active' || booking.status === 'paid') && 
      booking.sessions_remaining > 0 && 
      booking.payment_status === 'paid'
    );
    if (!availableBooking) {
      alert('No available sessions found. All your homework packages have been used or are inactive.');
      return;
    }
    // Use the booking ID with available sessions
    const homeworkBookingId = availableBooking.id;

    setBookingLoading(true);
    try {
      const enrollmentData = {
        homework_booking_id: homeworkBookingId,
        slot_id: selectedSlot.id,
        student_notes: studentNotes || undefined
      };

      const response = await apiService.enrollInHomeworkSession(enrollmentData, idToken);
      if (response.success) {
        alert('Slot booked successfully!');
        setShowBookingModal(false);
        
        // Refresh slots to update availability
        const availableRes = await apiService.getAvailableSlots();
        const availableSlots = Array.isArray(availableRes?.slots) ? availableRes.slots : [];
        setAllSlots(availableSlots);
        setSlots(availableSlots);
        
        // Reset form
        setStudentNotes('');
        setSelectedSlot(null);
      } else {
        alert(response.error?.message || 'Failed to book slot. Please try again.');
      }
    } catch (error) {
      console.error('Slot booking error:', error);
      alert('Failed to book slot. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Filters Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">
                <i className="fas fa-filter me-2 text-primary"></i>
                Filter Available Slots
              </h5>
              <div className="row">
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <i className="fas fa-calendar me-2 text-primary"></i>
                    Date <span style={{ color: 'red' }}>*</span>
                  </label>
                  <input
                    type="date"
                    name="start_time"
                    value={filters.start_time}
                    onChange={handleFilterChange}
                    required
                    className="form-control"
                  />
                </div>
                <div className="col-md-6">
                  <label className="fw-semibold mb-2">
                    <i className="fas fa-door-open me-2 text-primary"></i>
                    Room Type
                  </label>
                  <select
                    name="room_type"
                    value={filters.room_type}
                    onChange={handleFilterChange}
                    className="form-select"
                  >
                    <option value="">All Room Types</option>
                    {roomTypes.map((type) => (
                      <option key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-12">
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="btn btn-outline-secondary"
                    >
                      <i className="fas fa-times me-1"></i>
                      Clear Filters
                    </button>
                    <div className="ms-auto">
                      <span className="text-muted small">
                        {slots.length} slot{slots.length !== 1 ? 's' : ''} found
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {slots.length > 0 ? (
          slots.map((slot) => (
            <div className="col-xl-4 col-lg-6 col-md-6 d-flex" key={slot.id}>
              <div className="card slot-card flex-fill border-0 shadow-sm">
                <div className="card-header bg-light border-0 pb-2">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h6 className="card-title mb-1 fw-bold">{slot.room_name}</h6>
                      <div className="d-flex align-items-center">
                        <i className={`fas ${getRoomTypeIcon(slot.room_type)} ${getRoomTypeColor(slot.room_type)} me-2`}></i>
                        <span className={`badge bg-light ${getRoomTypeColor(slot.room_type)} text-capitalize`}>
                          {slot.room_type}
                        </span>
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="badge bg-secondary text-white">
                        {slot.available_spots} spots
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="card-body pt-2">
                  {/* Date and Time */}
                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-calendar-alt text-muted me-2"></i>
                      <span className="fw-medium">{formatDate(slot.slot_date)}</span>
                    </div>
                    {/* <div className="d-flex align-items-center">
                      <i className="fas fa-clock text-muted me-2"></i>
                      <span className="fw-bold text-primary">
                        {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                      </span>
                      <span className="badge bg-light text-dark ms-2">
                        {slot.duration_hours}h
                      </span>
                    </div> */}
                  </div>

                  {/* Session Description */}
                  {slot.session_description && (
                    <div className="mb-3">
                      <p className="text-muted small mb-0">
                        <i className="fas fa-info-circle me-1"></i>
                        {slot.session_description}
                      </p>
                    </div>
                  )}

                  {/* Slot Details */}
                  <div className="row text-center mb-3">
                    <div className="col-4">
                      <div className="border-end">
                        <div className="h6 mb-0 text-primary">{slot.max_students}</div>
                        <small className="text-muted">Max Students</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="border-end">
                        <div className="h6 mb-0 text-primary">{slot.current_bookings}</div>
                        <small className="text-muted">Booked</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="h6 mb-0 text-secondary">{slot.timezone}</div>
                      <small className="text-muted">Timezone</small>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-secondary btn-sm"
                      disabled={slot.available_spots < 1}
                      onClick={() => handleBookingSlot(slot)}
                    >
                      <i className="fas fa-calendar-plus me-1"></i>
                      {slot.available_spots === 0 ? 'Session Full' : 'Join Session'}
                    </button>
                  </div>
                </div>

                {/* Footer with additional info */}
                {/* <div className="card-footer bg-transparent border-0 pt-0">
                  <div className="d-flex justify-content-between align-items-center text-muted small">
                    <span>
                      <i className="fas fa-video me-1"></i>
                      Zoom Meeting
                    </span>
                    {slot.is_recurring && (
                      <span className="badge bg-light text-dark">
                        <i className="fas fa-redo me-1"></i>
                        Recurring
                      </span>
                    )}
                  </div>
                </div> */}
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center">
            <p>No available slots found.</p>
          </div>
        )}
      </div>
      
      {/* Simplified Slot Booking Modal */}
      {showBookingModal && selectedSlot && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-calendar-plus me-2"></i>
                  Book Slot - {selectedSlot.room_name}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowBookingModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Selected Slot Details</h6>
                    <div className="card bg-light">
                      <div className="card-body">
                        <p><strong>Room:</strong> {selectedSlot.room_name}</p>
                        <p><strong>Subject:</strong> {selectedSlot.room_type}</p>
                        <p><strong>Date:</strong> {formatDate(selectedSlot.slot_date)}</p>
                        <p><strong>Time:</strong> {formatTime(selectedSlot.start_time)} - {formatTime(selectedSlot.end_time)}</p>
                        <p><strong>Duration:</strong> {selectedSlot.duration_hours} hours</p>
                        <p className="mb-0"><strong>Available Spots:</strong> {selectedSlot.available_spots}</p>
                      </div>
                    </div>

                    {/* My Current Bookings */}
                    {myBookings.length > 0 && (
                      <div className="mt-4">
                        <h6 className="fw-bold mb-3">My Active Packages</h6>
                        <div className="table-responsive">
                          <table className="table table-sm">
                            <thead>
                              <tr>
                                <th>Package</th>
                                <th>Sessions Left</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {myBookings.filter(booking => booking.status === 'active').map(booking => (
                                <tr key={booking.id}>
                                  <td>{booking.package_snapshot.name}</td>
                                  <td>{booking.remaining_sessions}/{booking.total_sessions}</td>
                                  <td>
                                    <span className="badge bg-success">
                                      {booking.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Booking Notes</h6>
                    <form>
                      <div className="mb-3">
                        <label className="form-label">Student Notes (Optional)</label>
                        <textarea 
                          className="form-control"
                          rows={4}
                          placeholder="Any special requirements, topics you'd like to focus on, or questions you have..."
                          value={studentNotes}
                          onChange={(e) => setStudentNotes(e.target.value)}
                        />
                        <small className="form-text text-muted">
                          Let your tutor know what you'd like to work on during this session.
                        </small>
                      </div>
                    </form>

                    {myBookings.length === 0 && (
                      <div className="alert alert-warning">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        <strong>No Active Packages:</strong> You need to purchase a homework package first to book slots.
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setShowBookingModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  disabled={bookingLoading || myBookings.length === 0}
                  onClick={handleSlotBookingSubmit}
                >
                  {bookingLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Booking...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-calendar-check me-2"></i>
                      Book Slot
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Pagination */}
      {slots.length > 0 && (
        <div className="row align-items-center mt-4">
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
      )}
    </>
  );
};

export default HomeworkGrid;