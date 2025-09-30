import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';
import { apiService } from '../../../../services/api/api.service';
import { all_routes } from '../../../router/all_routes';
import { Button, Modal, Input, message, Spin } from 'antd';

interface AnswerInfo {
  answer_text: string;
  answer_type: string;
}
interface Question {
  question_id: string;
  question_text: string;
  answer_info: AnswerInfo;
}

interface Section {
  section_info: {
    section_id: string;
    section_title: string;
  };
  questions: Question[];
}



const TutorQuestionnaireDetailPage: React.FC = () => {
  // Helper to get Yes/No for certifications
  function getCertificationsYesNo() {
    // Find the section and question for certifications
    for (const section of sections) {
      for (const q of section.questions) {
        if (q.question_text.toLowerCase().includes('certification')) {
          return q.answer_info && q.answer_info.answer_text ? 'Yes' : 'No';
        }
      }
    }
    return 'No';
  }
  // Define which sections and questions to show, their order, and alternate display names
  const sectionOrder = [
    'Your Teaching Expertise',
    'Upload Your Documents',
    'Experience',
  ];
  const sectionDisplayNames: Record<string, string> = {
    'Your Teaching Expertise': 'Teaching Expertise',
    'Upload Your Documents': 'Certification and pricing',
    'Experience': 'Work Experience',
  };
  const questionOrder: Record<string, string[]> = {
    'Your Teaching Expertise': [
       'Email', 'Subject Interests', 'Teaching Experience', 'Qualifications', 
       'Previous Tutoring Rating', 'Brief Biography', 'Alma Mater(Institution Graduated From)'],
    'Upload Your Documents': [ 'Expected Pricing'],
    'Experience': ['Years of Experience'],
  };
  const questionDisplayNames: Record<string, string> = {
    'Email': 'Contact Email',
    'Highest Degree': 'Degree',
    'Years of Experience': 'Experience (Years)',
    'Subject Interests': 'Interests',
    'Teaching Experience': 'Experience',
    'Qualifications': 'Qualifications',
    'Previous Tutoring Rating': 'Previous Tutoring Rating',
    'Brief Biography': 'Biography',
    'Teaching Certification': 'Certification',
    'Alma Mater(Institution Graduated From)': 'Alma Mater',
    'Certifications': 'Certifications',
    'Expected Pricing': 'Expected Hourly Rate',
  };
  // Modal for subscription prompt
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  // Contact us success modal
  const [showContactSuccessModal, setShowContactSuccessModal] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const navigate = useNavigate();
  const { idToken, apiUser } = useAuth();
  // Get id from route params
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tutorProfiles, setTutorProfiles] = useState<any>([]);

  // Modal state and handlers
  const [showModal, setShowModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [modalAvailability, setModalAvailability] = useState<any[]>([]);
  const [modalMonth, setModalMonth] = useState(new Date().getMonth());
  const [modalYear, setModalYear] = useState(new Date().getFullYear());
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState("");
  const [modalSelectedSlotIdx, setModalSelectedSlotIdx] = useState<number | null>(null);
  const [modalCostDetails, setModalCostDetails] = useState<any>(null);
  const [modalCostLoading, setModalCostLoading] = useState(false);
  const [modalCostError, setModalCostError] = useState("");
  const [modalNotes, setModalNotes] = useState("");
  const [modalCoupon, setModalCoupon] = useState("");
  const [modalCredits, setModalCredits] = useState(0);

  // Fetch availability for modal
  useEffect(() => {
    if (!selectedProfile || !showModal) return;
    const fetchAvailability = async () => {
      setModalLoading(true);
      setModalError("");
      setModalAvailability([]);
      setModalSelectedSlotIdx(null);
      setModalCostDetails(null);
      try {
        // Fetch all available slots
        const res = await apiService.getAvailableTutors();
        let allSlots = Array.isArray(res) ? res : (res.data || res.availability || []);
        console.log("All Slots:", allSlots);
        console.log("Selected Profile:", selectedProfile);
        // Filter slots for the selected tutor
        const filteredSlots = allSlots.filter((slot: any) => {
          return slot.tutorId === selectedProfile.user_id || slot.tutorId === selectedProfile.id;
        });
        console.log("Filtered Slots for Tutor:", filteredSlots);
        // Further filter by selected month and year
        const monthSlots = filteredSlots.filter((slot: any) => {
          const start = new Date(slot.start_time);
          console.log("Slot Start Time:", start, "Month:", start.getUTCMonth(), "Year:", start.getUTCFullYear());
          return start.getUTCFullYear() === modalYear && start.getUTCMonth() === modalMonth;
        });
        console.log("Filtered Slots:", monthSlots);
        setModalAvailability(monthSlots);
      } catch (err) {
        setModalError("Failed to load availability");
      } finally {
        setModalLoading(false);
      }
    };
    fetchAvailability();
  }, [selectedProfile, showModal, modalMonth, modalYear, idToken]);

  // Fetch cost breakdown for selected slot

  // Only call calculate API when a slot is clicked
  const handleSlotSelect = async (idx: number) => {
    if (!idToken) {
      setShowModal(false);
      setShowSubscriptionModal(true);
      return;
    }
    setModalSelectedSlotIdx(idx);
    setModalCostLoading(true);
    setModalCostError("");
    setModalCostDetails(null);
    try {
      const slot = modalAvailability[idx];
      const res = await apiService.calculateLearnerBookingCost({
        availabilitySlotId: slot.slotId || slot.availability_slot_id,
        tutorProfileId: selectedProfile.profile_id,
        startTime: slot.start_time,
        endTime: slot.end_time,
        subject: slot.subject || "anonymous",
        notes: modalNotes || "Need help",
        selectedDuration: slot.duration || 60,
        useCredits: modalCredits > 0,
        creditsToUse: modalCredits,
        discountCode: modalCoupon,
      }, idToken);
      if (res?.success && res.data) {
        setModalCostDetails(res.data);
      } else {
        setModalCostError("Failed to calculate cost");
      }
    } catch (err) {
      setModalCostError("Failed to calculate cost");
    } finally {
      setModalCostLoading(false);
    }
  };
  // Subscription required modal
  const SubscriptionModal = () => (
    <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Purchase Required</h5>
            <button type="button" className="btn-close" onClick={() => setShowSubscriptionModal(false)}></button>
          </div>
          <div className="modal-body">
            <p>You need to purchase a <b>Learner plan</b> to book a slot.</p>
          </div>
          <div className="modal-footer gap-2">
            <button className="btn bg-primary" onClick={() => { setShowSubscriptionModal(false); navigate(all_routes.pricingPlan); }}>View Plans</button>
            <button className="btn btn-secondary" onClick={() => setShowSubscriptionModal(false)}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact success modal
  const ContactSuccessModal = () => (
    <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }} tabIndex={-1}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4">
          <div className="modal-header bg-success text-white rounded-top-4 border-0">
            <h5 className="modal-title fw-bold text-white">
              <i className="fas fa-check-circle me-2"></i>
              Message Sent Successfully!
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={() => setShowContactSuccessModal(false)}></button>
          </div>
          <div className="modal-body p-4 text-center">
            <div className="mb-4">
              <div className="avatar avatar-xl bg-success-transparent rounded-circle mx-auto mb-3">
                <i className="fas fa-envelope text-success" style={{ fontSize: '2rem' }}></i>
              </div>
              <h4 className="text-success mb-3">Thank You!</h4>
              <p className="text-muted mb-4">
                Your inquiry has been sent successfully. Our team will get back to you soon regarding this tutor profile.
              </p>
            </div>

            <div className="bg-success bg-opacity-10 border border-success rounded-3 p-3 mb-4">
              <h6 className="fw-bold text-success mb-2">
                <i className="fas fa-info-circle me-2"></i>
                What happens next?
              </h6>
              <ul className="list-unstyled text-start mb-0">
                <li className="mb-2">
                  <i className="fas fa-clock text-success me-2"></i>
                  <small className="text-success">We'll review your inquiry within 24 hours</small>
                </li>
                <li className="mb-2">
                  <i className="fas fa-user-tie text-success me-2"></i>
                  <small className="text-success">Our team will contact the tutor on your behalf</small>
                </li>
                <li className="mb-2">
                  <i className="fas fa-phone text-success me-2"></i>
                  <small className="text-success">You'll receive an update via email or phone</small>
                </li>
                <li>
                  <i className="fas fa-calendar-check text-success me-2"></i>
                  <small className="text-success">We'll help arrange a suitable time for both parties</small>
                </li>
              </ul>
            </div>
          </div>
          <div className="modal-footer border-0 pb-4 pt-0 d-flex justify-content-center">
            <button 
              type="button" 
              className="btn btn-success px-5 fw-semibold shadow-sm" 
              onClick={() => setShowContactSuccessModal(false)}
            >
              <i className="fas fa-thumbs-up me-2"></i>
              Got it!
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Book slot handler
  const handleBookSlot = async () => {
    if (modalSelectedSlotIdx === null) {
      setModalCostError('Please select a slot first.');
      return;
    }
    setModalCostError("");
    const selectedSlot = modalAvailability[modalSelectedSlotIdx];
    try {
      // 1. Call backend to create PaymentIntent for this booking
      const res = await apiService.createOneOnOneSessionPaymentIntent({
        availabilitySlotId: selectedSlot.id || selectedSlot.availability_slot_id || selectedSlot.slotId,
        tutorProfileId: selectedProfile?.profile_id || selectedProfile?.id,
        startTime: selectedSlot.start_time,
        endTime: selectedSlot.end_time,
        subject: selectedSlot.subject || "anonymous",
        notes: modalNotes || "Need help",
        amount: modalCostDetails?.cost_breakdown?.total_amount || selectedSlot.price_override || selectedProfile?.hourly_rate,
        selectedDuration: selectedSlot.duration || 60,
      }, idToken || '');

      if (res?.success && res.data?.client_secret) {
        // 2. Redirect to StripePaymentPage with clientSecret
        navigate(all_routes.stripeCheckout, {
          state: {
            clientSecret: res.data.client_secret,
            costDetails: modalCostDetails,
            totalAmount: res.data.total_amount,
            currency: res.data.currency,
            paymentIntentId: res.data.payment_intent_id,
            metadata: res.data.metadata,
            paymentType: '1on1'
          }
        });
      } else {
        setModalCostError('Could not initiate payment.');
      }
    } catch (err) {
      setModalCostError('Could not initiate payment.');
    }
  };


  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    apiService.gettutorquestionnaireprofilebyid(id)
      .then((res: any) => {
        setData(res);
        console.log('Questionnaire Detail Res:', res);  
      })
      .catch(() => setError('Failed to load questionnaire details'))
      .finally(() => setLoading(false));
  }, [id]);


// Fetch tutor profiles based on user ID
const fetchTutors = useCallback(async () => {
  try {
    const profileRes = await apiService.getProfileId(id as string);
    console.log("Profile Res:", profileRes);

    // Normalize response to an array
    const tutorProfiles = Array.isArray(profileRes?.data)
      ? profileRes.data
      : profileRes?.data
        ? [profileRes.data]
        : [];

    setTutorProfiles(tutorProfiles);
  } catch (err) {
    console.error("Error fetching tutor profiles:", err);
    setTutorProfiles([]); // Set empty array on error
  }
}, [id]);


  useEffect(() => {
    fetchTutors();
  }, [fetchTutors]);

  if (loading) {
    return (
      <div className="container py-4 text-center">
        <span className="spinner-border" role="status" aria-hidden="true"></span>
        <span className="ms-2">Loading...</span>
      </div>
    );
  }
  if (error) {
    return <div className="container py-4"><div className="alert alert-danger">{error}</div></div>;
  }
  if (!data) {
    return <div className="container py-4"><div className="alert alert-info">No data found.</div></div>;
  }

  const { user_info, detailed_answers } = data;
  const detailed = detailed_answers && detailed_answers[0];
  const sections = detailed ? Object.values(detailed.sections) as Section[] : [];

  // Contact Us handler
  const handleContactUs = async () => {
    setContactLoading(true);
    try {
      // Debug logging
      console.log('Debug info:', {
        id: id,
        user_info: user_info,
        idToken: idToken ? 'Present' : 'Missing',
        apiUser: apiUser,
        'apiUser.data': apiUser?.data,
        'logged-in user name': apiUser?.data?.display_name,
        'logged-in user email': apiUser?.data?.email
      });

      const contactData = {
        name: apiUser?.data?.display_name || 'Anonymous',
        email: apiUser?.data?.email || 'No email provided',
        phone: '', // Optional field
        subject: 'Tutor Profile Inquiry',
        category: 'Course Issues',
        message: `USER ID : ${user_info?.id || 'Not available'} , NAME : ${user_info?.display_name || 'this tutor'} , EMAIL: ${user_info?.email || 'No email provided'}`,
      };
      
      console.log('Contact request data:', contactData);
      
      // Call the API to create a contact ticket
      await apiService.createContactTicket(contactData, idToken || '');
      
      // Show success message
      message.success('Thank you! Your inquiry has been sent successfully. Our team will contact you within 24 hours.');
      
    } catch (error) {
      console.error('Error sending contact request:', error);
      
      // Show error message
      message.error('Unable to send your inquiry at this time. You need to login or create an account first.');
      navigate(all_routes.login);
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
          <div className="card shadow border-0 mb-4 p-4">
            <div className="col-lg-12">
            <button
            className="btn bg-primary rounded-pill mb-4"
            style={{ minWidth: 100 }}
            onClick={() => navigate(-1)}
          >
            <i className="isax isax-arrow-left-2 me-1" />Back</button>
            <div className="d-flex align-items-center mb-4">
              <img
                src={user_info?.photo_url || '/assets/img/user/user.png'}
                alt={user_info?.display_name || user_info?.email || 'Tutor'}
                className="rounded-circle me-4"
                style={{ width: 90, height: 90, objectFit: 'cover', border: '2px solid #e0e0e0' }}
              />
              <div>
                <h3 className="mb-1">{user_info?.display_name || 'Anonymous Tutor'}</h3>
                {/* <div className="text-muted mb-1">{user_info?.email}</div> */}
                <div className="small text-secondary">Joined: {user_info?.created_at ? new Date(user_info.created_at).toLocaleDateString() : '-'}</div>
                {/* Certifications Yes/No summary */}
              <div className="mb-3">
                <b>Certifications:</b> {getCertificationsYesNo()}
              </div>
              </div>
            </div>

            <div>

              {sectionOrder
                .map(sectionTitle => {
                  const section = sections.find(s => s.section_info.section_title === sectionTitle);
                  if (!section) return null;
                  return (
                    <div key={section.section_info.section_id} className="mb-4">
                      <div className="d-flex align-items-center mb-2">
                        <div style={{ width: 6, height: 28, background: '#007bff', borderRadius: 3, marginRight: 12 }}></div>
                        <h5 className="mb-0" style={{ fontWeight: 600 }}>{sectionDisplayNames[section.section_info.section_title] || section.section_info.section_title}</h5>
                      </div>
                      <div className="card border-0 bg-light p-3">
                        {questionOrder[section.section_info.section_title]?.map(qText => {
                          const q = section.questions.find(qq => qq.question_text === qText);
                          if (!q) return null;
                          return (
                            <div key={q.question_id} className="mb-2 row align-items-center">
                              <div className="col-md-5 col-12 fw-semibold text-dark">{questionDisplayNames[q.question_text] || q.question_text}</div>
                              <div className="col-md-7 col-12">
                                {q.answer_info && q.answer_info.answer_type === 'Text' && (
                                  <span>{q.answer_info.answer_text || <span className="text-muted">-</span>}</span>
                                )}
                                {q.answer_info && q.answer_info.answer_type === 'File' && q.answer_info.answer_text && (
                                  <a href={q.answer_info.answer_text} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">View File</a>
                                )}
                                {/* Add more answer type renderings as needed */}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
            <div className="text-center">
              <h3 className='mb-4'>My Profiles</h3>
              <div className='border-bottom mb-4'></div>
              <div className="row">
                {tutorProfiles.length === 0 && (
                  <div className="text-muted border rounded bg-light">
                    {/* Desktop/Tablet layout - flexbox layout with content and button */}
                    <div className="d-none d-sm-flex p-4 align-items-center">
                      <div className="flex-grow-1">
                        <div><b>No Available Slots? No Worries!</b></div>
                        <div>It looks like this tutor doesn't have any open slots at the moment — but we've got you covered</div>
                      </div>
                      <div className="ms-3">
                        <button 
                          className='btn btn-primary text-nowrap' 
                          onClick={handleContactUs}
                          disabled={contactLoading}
                        >
                          {contactLoading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Sending...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-envelope me-2"></i>
                              Contact Us
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    
                    {/* Mobile layout - stacked vertically */}
                    <div className="d-block d-sm-none p-4">
                      <div className="mb-3">
                        <div><b>No Available Slots? No Worries!</b></div>
                        <div>It looks like this tutor doesn't have any open slots at the moment — but we've got you covered</div>
                      </div>
                      <div className="text-center">
                        <button 
                          className='btn btn-primary text-nowrap' 
                          onClick={handleContactUs}
                          disabled={contactLoading}
                        >
                          {contactLoading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Sending...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-envelope me-2"></i>
                              Contact Us
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {tutorProfiles.map((profile: any) => (
                  <div key={profile.profile_id} className="col-md-4 mb-4">
                    <div className="card h-100" style={{ minHeight: 120, display: 'flex', flexDirection: 'column' }}>
                      <div className="card-body d-flex flex-column" style={{ flex: 1 }}>
                        <h5 className="card-title mb-3"> 
                          <span className='value'>{profile.display_name || 'Anonymous Tutor'}</span> 
                        </h5>
                        
                        <div className="row mb-1">
                          <div className="col-6 text-start ps-0">
                            <span className='title ms-1'>Title:</span>
                          </div>
                          <div className="col-6 text-start ps-0">
                            <span className='value '>{profile.title || '-'}</span>
                          </div>
                        </div>
                        
                        <div className="row mb-1">
                          <div className="col-6 text-start ps-0">
                            <span className='title ms-1'>Specialization:</span>
                          </div>
                          <div className="col-6 text-start ps-0">
                            <span className='value '>{Array.isArray(profile.specialization) ? profile.specialization.join(', ') : '-'}</span>
                          </div>
                        </div>
                        
                        <div className="row mb-1">
                          <div className="col-6 text-start ps-0">
                            <span className='title ms-1'>Experience:</span>
                          </div>
                          <div className="col-6 text-start ps-0">
                            <span className='value '>{profile.experience_years || '-'} years</span>
                          </div>
                        </div>
                        
                        <div className="row mb-3">
                          <div className="col-6 text-start ps-0">
                            <span className='title ms-1'>Hourly Rate:</span>
                          </div>
                          <div className="col-6 text-start ps-0">
                            <span className='value '>{profile.hourly_rate || '-'} {profile.currency || ''}</span>
                          </div>
                        </div>
                        
                        <div className="mt-auto d-flex align-items-end">
                          <button
                            className="btn btn-primary w-100"
                            onClick={() => {
                              setSelectedProfile(profile);
                              setShowModal(true);
                              setModalMonth(new Date().getMonth());
                              setModalYear(new Date().getFullYear());
                              setModalNotes("");
                              setModalCoupon("");
                              setModalCredits(0);
                            }}
                          >
                            View Profile
                          </button>
                        </div>
                              {/* Modal for tutor details, availability, cost breakdown, booking */}
                          {showSubscriptionModal && <SubscriptionModal />}
                          {showContactSuccessModal && <ContactSuccessModal />}
                          {showModal && selectedProfile && (
                                <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }} tabIndex={-1}>
                                  <div className="modal-dialog modal-lg modal-dialog-centered">
                                    <div className="modal-content">
                                      <div className="modal-header">
                                        <h5 className="modal-title">{selectedProfile.display_name || 'Tutor Profile'}</h5>
                                        <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                                      </div>
                                      <div className="modal-body">
                                        <div className="row">
                                          <div className="col-md-4 border-end text-left">
                                            <img
                                              src={selectedProfile.photo_url || '/assets/img/user/user.png'}
                                              alt={selectedProfile.display_name || 'Tutor'}
                                              className="rounded mb-3"
                                              style={{ width: 120, height: 120, objectFit: 'cover', border: '2px solid #eee' }}
                                            />
                                            {/* modal content */}
                                            <div className="row mb-2">
                                              <div className="col-6 text-start ps-0">
                                                <span className='title ms-1'>Title:</span>
                                              </div>
                                              <div className="col-6 text-start ps-0">
                                                <span className='value '>{selectedProfile.title || '-'}</span>
                                              </div>
                                            </div>
                                            
                                            <div className="row mb-2">
                                              <div className="col-6 text-start ps-0">
                                                <span className='title ms-1'>Specialization:</span>
                                              </div>
                                              <div className="col-6 text-start ps-0">
                                                <span className='value'>{Array.isArray(selectedProfile.specialization) ? selectedProfile.specialization.join(', ') : '-'}</span>
                                              </div>
                                            </div>
                                            
                                            <div className="row mb-2">
                                              <div className="col-6 text-start ps-0">
                                                <span className='title ms-1'>Education:</span>
                                              </div>
                                              <div className="col-6 text-start ps-0">
                                                <span className='value'>{Array.isArray(selectedProfile.education) ? selectedProfile.education.join(', ') : '-'}</span>
                                              </div>
                                            </div>
                                            
                                            <div className="row mb-2">
                                              <div className="col-6 text-start ps-0">
                                                <span className='title ms-1'>Experience:</span>
                                              </div>
                                              <div className="col-6 text-start ps-0">
                                                <span className='value'>{selectedProfile.experience_years || '-'} years</span>
                                              </div>
                                            </div>
                                            
                                            <div className="row mb-2">
                                              <div className="col-6 text-start ps-0">
                                                <span className='title ms-1'>Hourly Rate:</span>
                                              </div>
                                              <div className="col-6 text-start ps-0">
                                                <span className='value '>{selectedProfile.hourly_rate || '-'} {selectedProfile.currency || ''}</span>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="col-md-8">
                                            <h6>Availability</h6>
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                              <button className="btn btn-outline-secondary btn-sm me-2" onClick={() => {
                                                if (modalMonth === 0) {
                                                  setModalMonth(11); setModalYear(modalYear - 1);
                                                } else {
                                                  setModalMonth(modalMonth - 1);
                                                }
                                              }}>Prev</button>
                                              <span className="fw-bold">{new Date(modalYear, modalMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
                                              <button className="btn btn-outline-secondary btn-sm ms-2" onClick={() => {
                                                if (modalMonth === 11) {
                                                  setModalMonth(0); setModalYear(modalYear + 1);
                                                } else {
                                                  setModalMonth(modalMonth + 1);
                                                }
                                              }}>Next</button>
                                            </div>
                                            {modalLoading ? (
                                              <div>Loading availability...</div>
                                            ) : modalError ? (
                                              <div className="text-danger">{modalError}</div>
                                            ) : modalAvailability.length > 0 ? (
                                              <div className="mb-3">
                                                {modalAvailability.map((slot: any, idx: number) => {
                                                  const start = new Date(slot.start_time);
                                                  const end = new Date(slot.end_time);
                                                  const dateLabel = start.toLocaleDateString();
                                                  const startTime = start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
                                                  const endTime = end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
                                                  const isSelected = modalSelectedSlotIdx === idx;
                                                  return (
                                                    <button
                                                      key={idx}
                                                      type="button"
                                                      className="w-100 mb-2"
                                                      style={{
                                                        minWidth: 120,
                                                        minHeight: 40,
                                                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                                                        background: isSelected ? '#e3f0ff' : '#f7f7f7',
                                                        border: isSelected ? '2px solid #1976d2' : '1.5px solid #e0e0e0',
                                                        fontWeight: 500, fontSize: '1.05rem', borderRadius: '6px', cursor: 'pointer',
                                                        outline: isSelected ? '2px solid #1976d2' : 'none', boxShadow: isSelected ? '0 0 0 2px #b3d0f7' : 'none',
                                                        transition: 'all 0.15s', marginBottom: 0, marginTop: 0,
                                                      }}
                                                      onClick={() => handleSlotSelect(idx)}
                                                    >
                                                      <span style={{ fontSize: '1rem', color: '#222', fontWeight: 700, marginBottom: 2 }}>
                                                        {dateLabel} | {startTime} - {endTime}
                                                        <small style={{ fontSize: '0.8rem', color: '#666', marginLeft: '8px' }}>({Intl.DateTimeFormat().resolvedOptions().timeZone})</small>
                                                      </span>
                                                      <span style={{ fontSize: '0.95rem', color: '#555', fontWeight: 600, marginTop: 4 }}>
                                                        Price: {slot.price_override ? `${slot.price_override}` : `${selectedProfile.hourly_rate}`}
                                                      </span>
                                                    </button>
                                                  );
                                                })}
                                              </div>
                                            ) : (
                                              <div>
                                              <div className="text-muted"><b>No Available Slots? No Worries!</b>
                                                It looks like this tutor doesn’t have any open slots at the moment — but we’ve got you covered</div>
                                              <div className="text-center mt-3">
                                                 <button
                                                   className='btn btn-secondary text-nowrap'
                                                   onClick={handleContactUs}
                                                   disabled={contactLoading}
                                                 >
                                                   {contactLoading ? (
                                                   <>
                                                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                      Sending...
                                                    </>
                                                  ) : (
                                                    <>
                                                     <i className="fas fa-envelope me-2"></i>
                                                        Contact Us
                                                    </>
                                                 )}
                                                   </button>
                                                </div>
                                               </div>
                                            )}
                                            {/* Cost breakdown */}
                                            {modalSelectedSlotIdx !== null && (
                                              <div className="card mt-3">
                                                <div className="card-body">
                                                  <h6 className="fw-bold mb-2">Cost Breakdown</h6>
                                                  {modalCostLoading ? (
                                                    <div>Loading...</div>
                                                  ) : modalCostError ? (
                                                    <div className="text-danger">{modalCostError}</div>
                                                  ) : modalCostDetails ? (
                                                    <>
                                                      <div className="d-flex justify-content-between mb-1">
                                                        <span>Base Price</span>
                                                        <span>${modalCostDetails.cost_breakdown.session_fee}</span>
                                                      </div>
                                                      <div className="d-flex justify-content-between mb-1">
                                                        <span>Discount</span>
                                                        <span>- ${modalCostDetails.cost_breakdown.discount_amount}</span>
                                                      </div>
                                                      <div className="d-flex justify-content-between mb-1">
                                                        <span>Total Tax amount</span>
                                                        <span>${modalCostDetails.cost_breakdown.tax_amount}</span>
                                                      </div>
                                                      <div className="d-flex justify-content-between mb-1">
                                                        <span>Platform Fee</span>
                                                        <span>${modalCostDetails.cost_breakdown.platform_fee}</span>
                                                      </div>
                                                      <hr className="my-2" />
                                                      <div className="d-flex justify-content-between fw-bold">
                                                        <span>Total</span>
                                                        <span>${modalCostDetails.cost_breakdown.total_amount}</span>
                                                      </div>
                                                    </>
                                                  ) : (
                                                    <div>Select a slot to see cost breakdown.</div>
                                                  )}
                                                  <div className="mt-2">
                                                    <input
                                                      type="text"
                                                      className="form-control mb-2"
                                                      placeholder="Coupon code"
                                                      value={modalCoupon}
                                                      onChange={e => setModalCoupon(e.target.value)}
                                                    />
                                                    <input
                                                      type="number"
                                                      className="form-control mb-2"
                                                      placeholder="Credits to use"
                                                      min={0}
                                                      value={modalCredits}
                                                      onChange={e => setModalCredits(Number(e.target.value))}
                                                    />
                                                    <textarea
                                                      className="form-control mb-2"
                                                      rows={2}
                                                      placeholder="Notes for tutor"
                                                      value={modalNotes}
                                                      onChange={e => setModalNotes(e.target.value)}
                                                    />
                                                    <button className="btn btn-primary w-100" onClick={handleBookSlot} disabled={modalCostLoading || modalSelectedSlotIdx === null}>
                                                      Book Slot
                                                    </button>
                                                  </div>
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorQuestionnaireDetailPage;
