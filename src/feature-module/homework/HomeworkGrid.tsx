
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { all_routes } from "../router/all_routes";
import apiService from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import GetPaymentMethodId from "../Payments/GetPaymentMethodId";
import { 
  HomeworkPackage, 
  HomeworkBooking, 
  CreateHomeworkBookingRequest 
} from "../../types/homework.types";

// Stripe configuration
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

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
  const [bookingForm, setBookingForm] = useState<CreateHomeworkBookingRequest>({
    package_id: '',
    grade_level: 'high',
    subject: 'math',
    needs_test_prep: false,
    preferred_days: [],
    additional_notes: '',
    payment_method_id: ''
  });
  
  // Payment method states
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [paymentClientSecret, setPaymentClientSecret] = useState<string>('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [useExistingPaymentMethod, setUseExistingPaymentMethod] = useState(true);
  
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
            const bookings = Array.isArray(bookingsRes?.data) ? bookingsRes.data : [];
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
    // Pre-fill form with slot information
    setBookingForm(prev => ({
      ...prev,
      subject: slot.room_type as any, // Type assertion since we know the values match
      package_id: packages.length > 0 ? packages[0].id : '', // Default to first package
    }));
    setShowBookingModal(true);
  };

  const handleBookingFormChange = (field: keyof CreateHomeworkBookingRequest, value: any) => {
    setBookingForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePreferredDaysChange = (day: string, checked: boolean) => {
    setBookingForm(prev => ({
      ...prev,
      preferred_days: checked 
        ? [...(prev.preferred_days || []), day]
        : (prev.preferred_days || []).filter(d => d !== day)
    }));
  };

  const handleBookingSubmit = async () => {
    if (!idToken) {
      alert('Please log in to book a homework package');
      return;
    }

    // Basic validation
    if (!bookingForm.package_id || !bookingForm.grade_level || !bookingForm.subject) {
      alert('Please fill in all required fields');
      return;
    }

    // Check if we have a payment method
    if (!bookingForm.payment_method_id) {
      alert('Please select or create a payment method');
      return;
    }

    setBookingLoading(true);
    try {
      const response = await apiService.createHomeworkBooking(bookingForm, idToken);
      if (response.success) {
        alert('Homework package booked successfully!');
        setShowBookingModal(false);
        
        // Refresh data
        const bookingsRes = await apiService.getMyHomeworkBookings(idToken);
        const bookings = Array.isArray(bookingsRes?.data) ? bookingsRes.data : [];
        setMyBookings(bookings);
        
        // Reset form
        setBookingForm({
          package_id: '',
          grade_level: 'high',
          subject: 'math',
          needs_test_prep: false,
          preferred_days: [],
          additional_notes: '',
          payment_method_id: ''
        });
        setSelectedPaymentMethod('');
      } else {
        alert(response.error?.message || 'Failed to book package. Please try again.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Failed to book package. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCreatePaymentMethod = async () => {
    // For now, we'll use a modal with test payment method selection
    // In production, you would create a setup intent via your API
    setShowPaymentMethodModal(true);
  };

  const handlePaymentMethodCreated = (paymentMethodId: string) => {
    console.log('Payment method created:', paymentMethodId);
    setSelectedPaymentMethod(paymentMethodId);
    setBookingForm(prev => ({ ...prev, payment_method_id: paymentMethodId }));
    setShowPaymentMethodModal(false);
    alert('Payment method created successfully!');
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
                      <div className="badge bg-success text-white">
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
                    <div className="d-flex align-items-center">
                      <i className="fas fa-clock text-muted me-2"></i>
                      <span className="fw-bold text-primary">
                        {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                      </span>
                      <span className="badge bg-light text-dark ms-2">
                        {slot.duration_hours}h
                      </span>
                    </div>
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
                        <div className="h6 mb-0 text-success">{slot.current_bookings}</div>
                        <small className="text-muted">Booked</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="h6 mb-0 text-info">{slot.timezone}</div>
                      <small className="text-muted">Timezone</small>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-primary btn-sm"
                      disabled={slot.available_spots < 1}
                      onClick={() => handleBookingSlot(slot)}
                    >
                      <i className="fas fa-calendar-plus me-1"></i>
                      {slot.available_spots === 0 ? 'Fully Booked' : 'Book Package'}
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
      
      {/* Booking Modal */}
      {showBookingModal && selectedSlot && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-calendar-plus me-2"></i>
                  Book Homework Package - {selectedSlot.room_name}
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

                    {/* Available Packages */}
                    <h6 className="fw-bold mb-3 mt-4">Available Packages</h6>
                    {packagesLoading ? (
                      <div className="text-center py-3">
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Loading packages...
                      </div>
                    ) : (
                      <div className="card bg-light">
                        <div className="card-body">
                          {packages.length > 0 ? (
                            packages.map(pkg => (
                              <div key={pkg.id} className="form-check mb-2">
                                <input 
                                  className="form-check-input" 
                                  type="radio" 
                                  name="package"
                                  checked={bookingForm.package_id === pkg.id}
                                  onChange={() => handleBookingFormChange('package_id', pkg.id)}
                                />
                                <label className="form-check-label">
                                  <strong>{pkg.name}</strong> - ${pkg.price} {pkg.currency}<br/>
                                  <small className="text-muted">{pkg.total_sessions} sessions, {pkg.hours_per_session}h each</small>
                                </label>
                              </div>
                            ))
                          ) : (
                            <p className="text-muted mb-0">No packages available</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold mb-3">Booking Information</h6>
                    <form>
                      <div className="mb-3">
                        <label className="form-label">Grade Level <span className="text-danger">*</span></label>
                        <select 
                          className="form-select"
                          value={bookingForm.grade_level}
                          onChange={(e) => handleBookingFormChange('grade_level', e.target.value)}
                        >
                          {gradeLevels.map(level => (
                            <option key={level} value={level}>
                              {level.charAt(0).toUpperCase() + level.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Subject <span className="text-danger">*</span></label>
                        <select 
                          className="form-select"
                          value={bookingForm.subject}
                          onChange={(e) => handleBookingFormChange('subject', e.target.value)}
                        >
                          {subjects.map(subject => (
                            <option key={subject} value={subject}>
                              {subject.charAt(0).toUpperCase() + subject.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mb-3">
                        <div className="form-check">
                          <input 
                            className="form-check-input" 
                            type="checkbox" 
                            checked={bookingForm.needs_test_prep}
                            onChange={(e) => handleBookingFormChange('needs_test_prep', e.target.checked)}
                          />
                          <label className="form-check-label">
                            Needs Test Preparation
                          </label>
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Preferred Days</label>
                        <div className="row">
                          {daysOfWeek.map(day => (
                            <div key={day} className="col-6 col-md-4">
                              <div className="form-check">
                                <input 
                                  className="form-check-input" 
                                  type="checkbox" 
                                  checked={(bookingForm.preferred_days || []).includes(day)}
                                  onChange={(e) => handlePreferredDaysChange(day, e.target.checked)}
                                />
                                <label className="form-check-label">
                                  {day.charAt(0).toUpperCase() + day.slice(1)}
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Payment Method <span className="text-danger">*</span></label>
                        
                        {/* Payment Method Selection */}
                        <div className="card border">
                          <div className="card-body">
                            <div className="form-check mb-3">
                              <input 
                                className="form-check-input" 
                                type="radio" 
                                name="paymentOption"
                                checked={useExistingPaymentMethod}
                                onChange={() => setUseExistingPaymentMethod(true)}
                              />
                              <label className="form-check-label">
                                Use Test Payment Method
                              </label>
                            </div>
                            
                            {useExistingPaymentMethod && (
                              <div className="mb-3">
                                <select 
                                  className="form-select"
                                  value={selectedPaymentMethod}
                                  onChange={(e) => {
                                    setSelectedPaymentMethod(e.target.value);
                                    handleBookingFormChange('payment_method_id', e.target.value);
                                  }}
                                >
                                  <option value="">Select a test payment method</option>
                                  <option value="pm_card_visa">Visa Test Card (**** 4242)</option>
                                  <option value="pm_card_visa_debit">Visa Debit Test Card (**** 5556)</option>
                                  <option value="pm_card_mastercard">Mastercard Test Card (**** 5555)</option>
                                  <option value="pm_card_amex">American Express Test Card (**** 0005)</option>
                                </select>
                                <small className="form-text text-muted">
                                  These are test payment methods for development
                                </small>
                              </div>
                            )}
                            
                            <div className="form-check mb-3">
                              <input 
                                className="form-check-input" 
                                type="radio" 
                                name="paymentOption"
                                checked={!useExistingPaymentMethod}
                                onChange={() => setUseExistingPaymentMethod(false)}
                              />
                              <label className="form-check-label">
                                Create New Payment Method
                              </label>
                            </div>
                            
                            {!useExistingPaymentMethod && (
                              <div className="d-grid">
                                <button 
                                  type="button"
                                  className="btn btn-outline-primary"
                                  onClick={handleCreatePaymentMethod}
                                >
                                  <i className="fas fa-credit-card me-2"></i>
                                  Add New Payment Method
                                </button>
                                {selectedPaymentMethod && (
                                  <div className="alert alert-success mt-2 mb-0">
                                    <i className="fas fa-check-circle me-2"></i>
                                    Payment method created: {selectedPaymentMethod}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Additional Notes</label>
                        <textarea 
                          className="form-control"
                          rows={3}
                          placeholder="Any special requirements or notes..."
                          value={bookingForm.additional_notes}
                          onChange={(e) => handleBookingFormChange('additional_notes', e.target.value)}
                        />
                      </div>
                    </form>
                  </div>
                </div>

                {/* My Current Bookings */}
                {myBookings.length > 0 && (
                  <div className="row mt-4">
                    <div className="col-12">
                      <h6 className="fw-bold mb-3">My Current Bookings</h6>
                      <div className="table-responsive">
                        <table className="table table-sm">
                          <thead>
                            <tr>
                              <th>Package</th>
                              <th>Subject</th>
                              <th>Sessions</th>
                              <th>Status</th>
                              <th>Expires</th>
                            </tr>
                          </thead>
                          <tbody>
                            {myBookings.map(booking => (
                              <tr key={booking.id}>
                                <td>{booking.package_snapshot.name}</td>
                                <td className="text-capitalize">{booking.subject}</td>
                                <td>{booking.remaining_sessions}/{booking.total_sessions}</td>
                                <td>
                                  <span className={`badge ${
                                    booking.status === 'active' ? 'bg-success' :
                                    booking.status === 'expired' ? 'bg-danger' :
                                    'bg-secondary'
                                  }`}>
                                    {booking.status}
                                  </span>
                                </td>
                                <td>{new Date(booking.expires_at).toLocaleDateString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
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
                  disabled={bookingLoading || !bookingForm.package_id || !bookingForm.payment_method_id}
                  onClick={handleBookingSubmit}
                >
                  {bookingLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-credit-card me-2"></i>
                      Book Package
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Payment Method Creation Modal */}
      {showPaymentMethodModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-credit-card me-2"></i>
                  Add Payment Method
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowPaymentMethodModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="card">
                  <div className="card-body">
                    <h6 className="card-title mb-3">Select a Test Payment Method</h6>
                    <p className="text-muted mb-3">Choose from our test payment methods for development:</p>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <button 
                          className="btn btn-outline-primary w-100 p-3"
                          onClick={() => handlePaymentMethodCreated('pm_card_visa')}
                        >
                          <i className="fab fa-cc-visa fa-2x mb-2"></i><br/>
                          <strong>Visa Test Card</strong><br/>
                          <small>**** **** **** 4242</small>
                        </button>
                      </div>
                      <div className="col-md-6 mb-3">
                        <button 
                          className="btn btn-outline-primary w-100 p-3"
                          onClick={() => handlePaymentMethodCreated('pm_card_mastercard')}
                        >
                          <i className="fab fa-cc-mastercard fa-2x mb-2"></i><br/>
                          <strong>Mastercard Test</strong><br/>
                          <small>**** **** **** 5555</small>
                        </button>
                      </div>
                      <div className="col-md-6 mb-3">
                        <button 
                          className="btn btn-outline-primary w-100 p-3"
                          onClick={() => handlePaymentMethodCreated('pm_card_amex')}
                        >
                          <i className="fab fa-cc-amex fa-2x mb-2"></i><br/>
                          <strong>Amex Test Card</strong><br/>
                          <small>**** **** **** 0005</small>
                        </button>
                      </div>
                      <div className="col-md-6 mb-3">
                        <button 
                          className="btn btn-outline-primary w-100 p-3"
                          onClick={() => handlePaymentMethodCreated('pm_card_visa_debit')}
                        >
                          <i className="fab fa-cc-visa fa-2x mb-2"></i><br/>
                          <strong>Visa Debit Test</strong><br/>
                          <small>**** **** **** 5556</small>
                        </button>
                      </div>
                    </div>
                    
                    <div className="alert alert-info">
                      <i className="fas fa-info-circle me-2"></i>
                      <strong>Note:</strong> These are test payment methods for development. No actual charges will be made.
                    </div>
                  </div>
                </div>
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