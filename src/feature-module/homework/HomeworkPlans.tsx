import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { all_routes } from "../router/all_routes";
import { apiService } from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import {
  HomeworkPackage,
  HomeworkBooking,
  CreateHomeworkBookingRequest
} from "../../types/homework.types";
import QuestionnaireStatic from './QuestionnaireStatic';

// Stripe configuration
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

//

// Static Questionnaire Wrapper Component - Uses the cleaned QuestionnaireStatic component
const StaticQuestionnaireWrapper: React.FC<{
  templateId: string;
  onComplete: (data: any) => void;
  uqId: string;
  initialAnswers?: any;
}> = ({ templateId, onComplete, uqId, initialAnswers }) => {
  const handleQuestionnaireComplete = (answers?: any) => {
    // Call onComplete with the answers and completion status
    onComplete({ completed: true, templateId, answers });
  };

  return (
    <QuestionnaireStatic
      uqId={uqId}
      templateId={templateId}
      onComplete={handleQuestionnaireComplete}
      initialAnswers={initialAnswers}
    />
  );
};

// Direct Payment Method Form Component
const DirectPaymentMethodForm: React.FC<{
  onPaymentMethodCreated: (paymentMethodId: string) => void;
}> = ({ onPaymentMethodCreated }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!stripe || !elements) {
      setError("Stripe.js has not loaded yet.");
      setLoading(false);
      return;
    }

    const cardElement = elements.getElement('card');
    if (!cardElement) {
      setError("Card element not found.");
      setLoading(false);
      return;
    }

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: 'Customer Name',
        },
      });

      if (error) {
        setError(error.message || "Failed to create payment method.");
      } else {
        onPaymentMethodCreated(paymentMethod.id);
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Card Details</label>
        <div className="border rounded p-3 bg-light">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
              },
            }}
          />
        </div>
      </div>
      {error && (
        <div className="alert alert-danger mb-3">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}
      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={!stripe || loading}
      >
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
            Creating...
          </>
        ) : (
          <>
            <i className="fas fa-credit-card me-2"></i>
            Create Payment Method
          </>
        )}
      </button>
    </form>
  );
};

type Plan = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  currency: string;
  duration_hours: number;
  sessions_included: number;
  hours_per_session: string;
  max_students_per_session: number;
  features: string[];
  display_order: number;
};

const HomeworkPlans = () => {
  const route = all_routes;
  const navigate = useNavigate();
  const { idToken } = useAuth();

  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Flow control states
  const [currentFlow, setCurrentFlow] = useState<'plans' | 'questionnaire' | 'payment'>('plans');
  const [questionnaireUqId, setQuestionnaireUqId] = useState<string>('');
  const [questionnaireData, setQuestionnaireData] = useState<any>(null);
  const [questionnaireAnswers, setQuestionnaireAnswers] = useState<any>(null); // Store actual form answers

  // Booking modal states
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [useExistingPaymentMethod, setUseExistingPaymentMethod] = useState(true);

  // Booking form state
  const [bookingForm, setBookingForm] = useState<CreateHomeworkBookingRequest>({
    package_id: '',
    grade_level: 'high',
    subject: 'math',
    needs_test_prep: false,
    preferred_days: [],
    additional_notes: '',
    payment_method_id: ''
  });

  // Available options
  const gradeLevels = ['elementary', 'middle', 'high', 'college'];
  const subjects = ['math', 'english', 'science', 'history', 'sat_act', 'other'];
  const daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiService.getHomeworkSubscriptions();
        if (response?.success && response?.packages && Array.isArray(response.packages)) {
          const sortedPlans = response.packages.sort((a: any, b: any) => {
            if (a.display_order !== b.display_order) {
              return a.display_order - b.display_order;
            }
            return parseFloat(a.price) - parseFloat(b.price);
          });
          setPlans(sortedPlans);
        } else {
          setError("No homework subscription packages available");
        }
      } catch (err: any) {
        console.error("Error fetching homework subscriptions:", err);
        setError("Failed to load subscription packages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  // Post-login redirect check
  useEffect(() => {
    if (idToken && plans.length > 0) {
      const storedIntent = localStorage.getItem('intentToHomeworkplan');
      if (storedIntent) {
        try {
          const intentData = JSON.parse(storedIntent);
          const intendedPlan = plans.find(plan => plan.id === intentData.planId);
          if (intendedPlan) {
            localStorage.removeItem('intentToHomeworkplan');
            // Directly trigger the modal instead of calling handleBookPlan
            setSelectedPlan(intendedPlan);
            setBookingForm(prev => ({ ...prev, package_id: intendedPlan.id }));
            setQuestionnaireUqId(`static_questionnaire_${intendedPlan.id}_${Date.now()}`);
            setCurrentFlow('questionnaire');
            setShowBookingModal(true);
          }
        } catch {
          localStorage.removeItem('intentToHomeworkplan');
        }
      }
    }
  }, [idToken, plans]);

  const handleBookPlan = async (plan: Plan) => {
    if (!idToken) {
      localStorage.setItem('intentToHomeworkplan', JSON.stringify({
        planId: plan.id,
        planName: plan.name
      }));
      alert('Please log in to book a homework package');
      navigate(route.login);
      return;
    }

    setSelectedPlan(plan);
    setBookingForm(prev => ({
      ...prev,
      package_id: plan.id
    }));

    // Generate a static questionnaire ID for this session (only once)
    if (!questionnaireUqId) {
      const staticQuestionnaireId = `static_questionnaire_${plan.id}_${Date.now()}`;
      setQuestionnaireUqId(staticQuestionnaireId);
    }
    setCurrentFlow('questionnaire');
    setShowBookingModal(true);
  };

  const handleQuestionnaireComplete = (completionData?: any) => {
    // Store questionnaire data locally
    if (completionData) {
      setQuestionnaireData(completionData);
      // Store the actual form answers for persistence
      if (completionData.answers) {
        setQuestionnaireAnswers(completionData.answers);
      }
      console.log('Questionnaire completed with data:', completionData);
    }

    // When questionnaire is completed, move to payment flow
    setCurrentFlow('payment');
  };

  const handleBackToQuestionnaire = () => {
    setCurrentFlow('questionnaire');
  };

  const handleBackToPlans = () => {
    setCurrentFlow('plans');
    setShowBookingModal(false);
    setSelectedPlan(null);
    setQuestionnaireUqId('');
    setQuestionnaireData(null);
    setQuestionnaireAnswers(null); // Clear stored answers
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

  const handleCreatePaymentMethod = () => {
    setShowPaymentMethodModal(true);
  };

  const handlePaymentMethodCreated = (paymentMethodId: string) => {
    console.log('Payment method created:', paymentMethodId);
    setSelectedPaymentMethod(paymentMethodId);
    setBookingForm(prev => ({ ...prev, payment_method_id: paymentMethodId }));
    setShowPaymentMethodModal(false);
    alert('Payment method created successfully!');
  };

  const handleBookingSubmit = async () => {
    if (!idToken) {
      alert('Please log in to book a homework package');
      return;
    }

    // Basic validation
    if (!bookingForm.package_id || !bookingForm.payment_method_id) {
      alert('Please fill in all required fields');
      return;
    }

    setBookingLoading(true);
    try {
      // Extract questionnaire answers and merge with booking form
      let mergedData = { ...bookingForm };

      if (questionnaireData?.answers) {
        const answers = questionnaireData.answers;

        // Directly use questionnaire answers, overriding form defaults
        Object.keys(answers).forEach(key => {
          const answerData = answers[key];
          if (answerData) {
            // Use questionnaire answers directly without transformation
            if (answerData.grade_level) {
              mergedData.grade_level = answerData.grade_level;
            }

            if (answerData.subject_help) {
              mergedData.subject = answerData.subject_help;
            }

            if (answerData.test_prep) {
              mergedData.needs_test_prep = answerData.test_prep.toLowerCase() === 'yes';
            }

            // Add any other questionnaire fields directly
            if (answerData.preferred_days && Array.isArray(answerData.preferred_days)) {
              mergedData.preferred_days = answerData.preferred_days;
            }
          }
        });
      }

      // Add additional metadata
      const bookingData = {
        ...mergedData,
        process_payment: false // Don't process payment immediately, just store payment method
      };

      console.log('Submitting booking with integrated questionnaire data:', bookingData);

      const response = await apiService.createHomeworkBooking(bookingData, idToken);
      if (response.success) {
        alert('Homework package booked successfully! You can now book individual sessions.');
        setShowBookingModal(false);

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
        setQuestionnaireData(null);

        // Navigate to homework grid to see available slots
        navigate(all_routes.homeworkGrid);
      } else {
        // Handle specific payment-related errors
        const errorMessage = response.error?.message || 'Failed to book package. Please try again.';
        if (errorMessage.includes('PaymentIntent') || errorMessage.includes('return_url')) {
          alert('There was an issue with the payment configuration. Please try using a test payment method or contact support.');
        } else {
          alert(errorMessage);
        }
      }
    } catch (error: any) {
      console.error('Booking error:', error);

      // Handle specific error types
      if (error.message && error.message.includes('PaymentIntent')) {
        alert('Payment configuration issue detected. Please try using a test payment method (pm_card_visa) or contact support.');
      } else if (error.message && error.message.includes('return_url')) {
        alert('Payment method configuration issue. Please try a different payment method or contact support.');
      } else {
        alert('Failed to book package. Please try again or contact support if the issue persists.');
      }
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <>
      <section className="pricing-plan-sec mb-5 mt-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 mx-auto">
              <div className="text-center mb-4">
                <h2 className="text-primary" style={{ fontWeight: '600' }}>Struggling with Homework? We're Here to Help.</h2>
                <h4 className="text-muted" style={{ fontWeight: '400' }}>Affordable expert-led support in small groups (3 min / 12 max)</h4>
              </div>
              <div className="mb-4">
                <h2 className="text-center mb-3">How It Works</h2>
                <div className="row g-4 align-items-center text-center">
                  <div className="col-12 col-md-3">
                    <div className="d-flex flex-column align-items-center gap-2">
                      <div
                        className="border rounded-3 d-flex align-items-center justify-content-center"
                        style={{ width: 72, height: 72 }}
                      >
                        <i className="fa-regular fa-square" aria-hidden="true"></i>
                      </div>
                      <div className="small text-uppercase text-muted">Step 1</div>
                      <div className="fw-medium">Choose your plan</div>
                    </div>
                  </div>

                  <div className="col-12 d-md-none d-flex justify-content-center py-2">
                    <i className="fas fa-chevron-down text-primary fs-3"></i>
                  </div>
                  <div className="d-none d-md-flex col-md-1 justify-content-center align-items-center">
                    <i className="fas fa-chevron-right text-primary fs-2"></i>
                  </div>

                  <div className="col-12 col-md-3">
                    <div className="d-flex flex-column align-items-center gap-2">
                      <div
                        className="border rounded-3 d-flex align-items-center justify-content-center"
                        style={{ width: 72, height: 72 }}
                      >
                        <i className="fa-regular fa-calendar-check" aria-hidden="true"></i>
                      </div>
                      <div className="small text-uppercase text-muted">Step 2</div>
                      <div className="fw-medium">Book your time slot</div>
                    </div>
                  </div>

                  <div className="col-12 d-md-none d-flex justify-content-center py-2">
                    <i className="fas fa-chevron-down text-primary fs-3"></i>
                  </div>
                  <div className="d-none d-md-flex col-md-1 justify-content-center align-items-center">
                    <i className="fas fa-chevron-right text-primary fs-2"></i>
                  </div>

                  <div className="col-12 col-md-3">
                    <div className="d-flex flex-column align-items-center gap-2">
                      <div
                        className="border rounded-3 d-flex align-items-center justify-content-center"
                        style={{ width: 72, height: 72 }}
                      >
                        <span className="fs-3">3</span>
                      </div>
                      <div className="small text-uppercase text-muted">Step 3</div>
                      <div className="fw-medium">Join a live tutoring room</div>
                      <div className="text-muted" style={{ marginTop: -6 }}>
                        with up to 12 students
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* New banner end */}

              <div>
                <h2 className="main-title mb-2 text-center">Choose The Right Plan</h2>
                <div
                  className="text-left m-4"
                  style={{ width: "100%", display: "flex", gap: "32px" }}
                >
                  <ul className="list-dot" style={{ flex: 1 }}>
                    <li>
                      <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                      We offer 4 tutoring rooms: Math, English, Science, SAT/ACT.
                    </li>
                    <li>
                      <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                      Each room accommodates 3 to 12 students.
                    </li>
                  </ul>
                  <ul className="list-dot" style={{ flex: 1 }}>
                    <li>
                      <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                      Currently, sessions are available for high schoolers.
                    </li>
                    <li>
                      <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                      The sessions will be running from 5PM to 9PM ET.
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-muted small mb-2 fst-italic">Upgrade your plan anytime but downgrades are not allowed at this time</h4>
                <h5 className="text-muted small fst-italic">** Cancellations are not prorated.**</h5>
              </div>
            </div>
          </div>

          {loading && (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading homework packages...</p>
            </div>
          )}
          {error && (
            <div className="alert alert-warning text-center" role="alert">
              {error}
            </div>
          )}
          {/* Responsive Plans Layout */}
          <div className="row pricing-cover justify-content-center position-relative">
            {/* Mobile Navigation Layout */}
            <div className="d-md-none position-relative" style={{ padding: '0 20px' }}>
              {/* Left Arrow - Positioned fully to left */}
              <button 
                className="position-absolute"
                style={{ 
                  left: '0px',
                  top: '50%',
                    transform: 'translateY(-50%)',
                  zIndex: 10,
                  width: '30px', 
                  height: '30px', 
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid #dee2e6',
                  borderRadius: '50%',
                  fontSize: '20px',
                  color: '#6c757d',
                  cursor: 'pointer',
                  boxShadow: '1 2px 4px rgba(0,0,0,0.1)'
                }}
                onClick={() => {
                  const container = document.querySelector('.mobile-slider-container');
                  if (container) {
                    const cardWidth = container.children[0]?.getBoundingClientRect().width || 0;
                    container.scrollBy({ left: -(cardWidth + 50), behavior: 'smooth' });
                  }
                }}
              >
                &#8249;
              </button>
              
              {/* Right Arrow - Positioned to right side */}
              <button 
                className="position-absolute"
                style={{ 
                  right: '0px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                  width: '30px', 
                  height: '30px', 
                  background: 'rgba(255,255,255,0.9)',
                  border: '1px solid #dee2e6',
                  borderRadius: '50%',
                  fontSize: '20px',
                  color: '#6c757d',
                  cursor: 'pointer',
                  boxShadow: '1 2px 4px rgba(0,0,0,0.1)'
                }}
                onClick={() => {
                  const container = document.querySelector('.mobile-slider-container');
                  if (container) {
                    const cardWidth = container.children[0]?.getBoundingClientRect().width || 0;
                    container.scrollBy({ left: (cardWidth + 50), behavior: 'smooth' });
                  }
                }}
              >
                &#8250;
              </button>
              
              {/* Cards Container */}
              <div 
                className="mobile-slider-container"
                style={{
                  display: 'flex',
                  overflowX: 'auto',
                  scrollBehavior: 'smooth',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  scrollSnapType: 'x mandatory',
                  padding: '0 60px' // Space for buttons on sides
                }}
              >
                <style>{`
                  .mobile-slider-container::-webkit-scrollbar { display: none; }
                `}</style>
                
                {plans.map((plan: Plan) => {
                  const isTrial = plan.name.toLowerCase().includes("trial");
                  const currencySymbol = plan.currency === "USD" ? "$" : plan.currency;
                  return (
                    <div 
                      key={`mobile-${plan.id}`}
                      className="flex-shrink-0"
                      style={{ 
                        width: '280px', // Fixed width for better control
                        minWidth: '280px',
                        marginRight: '16px',
                        scrollSnapAlign: 'center'
                      }}
                    >
                      <div className="pricing-item d-flex flex-column h-100">
                        <h5 className="mb-2">{plan.name}</h5>
                        {plan.description && <p className="plan-tagline">{plan.description}</p>}

                        {/* <div className="plan-details mb-3">
                          <small className="text-muted">
                            {plan.duration_hours} hours • {plan.sessions_included} sessions
                          </small>
                        </div> */}

                        <h1 className="mb-2">
                          <sup className="fs-24 me-1">{currencySymbol}</sup>{parseFloat(plan.price).toFixed(0)}
                          <span className="fs-3"> /monthly</span>
                        </h1>

                        <ul className="border-top pt-3 mt-3">
                          {Array.isArray(plan.features) && plan.features.length > 0 ? (
                            plan.features.map((feature: string, index: number) => (
                              <li key={index} className="d-flex align-items-center mb-3">
                                <span>{feature}</span>
                              </li>
                            ))
                          ) : (
                            <li className="d-flex align-items-center mb-3">
                              <span>No extra features</span>
                            </li>
                          )}

                          <li className="d-flex align-items-center mb-3">
                            <span>Max {plan.max_students_per_session} students per session</span>
                          </li>
                          <li className="d-flex align-items-center mb-3">
                            <span>{plan.hours_per_session} hours per session</span>
                          </li>
                        </ul>

                        <div className="plan-cta mt-auto">
                          <button
                            className="btn btn-start-free w-100"
                            onClick={() => handleBookPlan(plan)}
                          >
                            {isTrial ? "Start Trial" : "Book Now"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop Navigation Arrows - Positioned close but outside card area */}
            <button 
              className="position-absolute d-none d-md-block"
              style={{ 
                left: '-40px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10, 
                width: '40px', 
                height: '40px', 
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid #dee2e6',
                borderRadius: '50%',
                fontSize: '20px',
                color: '#6c757d',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
              onClick={() => {
                const container = document.querySelector('.desktop-slider-container');
                if (container) {
                  const cardWidth = container.children[0]?.getBoundingClientRect().width || 0;
                  container.scrollBy({ left: -(cardWidth + 16), behavior: 'smooth' });
                }
              }}
            >
              &#8249;
            </button>
            
            <button 
              className="position-absolute d-none d-md-block"
              style={{ 
                right: '-25px', // Closer to the card container
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10, 
                width: '40px', 
                height: '40px', 
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid #dee2e6',
                borderRadius: '50%',
                fontSize: '20px',
                color: '#6c757d',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
              onClick={() => {
                const container = document.querySelector('.desktop-slider-container');
                if (container) {
                  const cardWidth = container.children[0]?.getBoundingClientRect().width || 0;
                  container.scrollBy({ left: (cardWidth + 16), behavior: 'smooth' });
                }
              }}
            >
              &#8250;
            </button>



            {/* Desktop Layout - Always Slider */}
            <div className="d-none d-md-block w-100">
              <div 
                className="desktop-slider-container d-flex overflow-auto px-3"
                style={{
                  scrollBehavior: 'smooth',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  gap: '16px',
                  scrollSnapType: 'x mandatory'
                }}
              >
                <style>{`
                  .desktop-slider-container::-webkit-scrollbar { display: none; }
                `}</style>
                {plans.map((plan: Plan) => {
                  const isTrial = plan.name.toLowerCase().includes("trial");
                  const currencySymbol = plan.currency === "USD" ? "$" : plan.currency;
                  return (
                    <div 
                      key={`desktop-slider-${plan.id}`} 
                      className="flex-shrink-0"
                      style={{ 
                        width: 'calc(25% - 12px)', 
                        minWidth: '280px',
                        scrollSnapAlign: 'start'
                      }}
                    >
                      <div className="pricing-item d-flex flex-column h-100">
                        <h5 className="mb-2">{plan.name}</h5>
                        {plan.description && <p className="plan-tagline">{plan.description}</p>}

                        {/* <div className="plan-details mb-3">
                          <small className="text-muted">
                            {plan.duration_hours} hours • {plan.sessions_included} sessions
                          </small>
                        </div> */}

                        <h1 className="mb-2">
                          <sup className="fs-24 me-1">{currencySymbol}</sup>{parseFloat(plan.price).toFixed(0)}
                          <span className="fs-3"> /monthly</span>
                        </h1>

                        <ul className="border-top pt-3 mt-3">
                          {Array.isArray(plan.features) && plan.features.length > 0 ? (
                            plan.features.map((feature: string, index: number) => (
                              <li key={index} className="d-flex align-items-center mb-3">
                                <span>{feature}</span>
                              </li>
                            ))
                          ) : (
                            <li className="d-flex align-items-center mb-3">
                              <span>No extra features</span>
                            </li>
                          )}

                          <li className="d-flex align-items-center mb-3">
                            <span>Max {plan.max_students_per_session} students per session</span>
                          </li>
                          <li className="d-flex align-items-center mb-3">
                            <span>{plan.hours_per_session} hours per session</span>
                          </li>
                        </ul>

                        <div className="plan-cta mt-auto">
                          <button
                            className="btn btn-start-free w-100"
                            onClick={() => handleBookPlan(plan)}
                          >
                            {isTrial ? "Start Trial" : "Book Now"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Benefits Section */}
        <div className="row mt-4">
          <div className="col-lg-10 mx-auto">
            <h2 className="main-title mb-4 text-center">Additional Benefits</h2>
            <div className="d-flex justify-content-center">
              <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-4 text-muted small">
                <li className="d-flex align-items-center">
                  <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                  Personalized attention in small groups.
                </li>
                <li className="d-flex align-items-center">
                  <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                  Affordable compared to 1-on-1 tutoring.
                </li>
                <li className="d-flex align-items-center">
                  <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                  Live tutor support.
                </li>
                <li className="d-flex align-items-center">
                  <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                  Collaborative learning.
                </li>
                <li className="d-flex align-items-center">
                  <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                  Flexible scheduling.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && selectedPlan && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-calendar-plus me-2"></i>
                  {currentFlow === 'questionnaire' ? 'Complete Your Profile' :
                    currentFlow === 'payment' ? 'Payment Information' :
                      `Book ${selectedPlan.name} Package`}
                </h5>
                <button type="button" className="btn-close" onClick={handleBackToPlans}></button>
              </div>

              {/* Progress Indicator */}
              <div className="modal-header border-0 pb-0">
                <div className="w-100">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                      <div className={`rounded-circle d-flex align-items-center justify-content-center me-2 ${currentFlow === 'questionnaire' ? 'bg-primary text-white' : 'bg-success text-white'
                        }`} style={{ width: '30px', height: '30px', fontSize: '14px' }}>
                        {currentFlow === 'questionnaire' ? '1' : '✓'}
                      </div>
                      <span className={currentFlow === 'questionnaire' ? 'fw-bold' : 'text-muted'}>Questionnaire</span>
                    </div>
                    <div className="flex-grow-1 mx-3" style={{ height: '2px', backgroundColor: currentFlow === 'payment' ? '#28a745' : '#dee2e6' }}></div>
                    <div className="d-flex align-items-center">
                      <div className={`rounded-circle d-flex align-items-center justify-content-center me-2 ${currentFlow === 'payment' ? 'bg-primary text-white' : 'bg-light text-muted'
                        }`} style={{ width: '30px', height: '30px', fontSize: '14px' }}>
                        2
                      </div>
                      <span className={currentFlow === 'payment' ? 'fw-bold' : 'text-muted'}>Payment</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-body">
                {/* Questionnaire Flow */}
                {currentFlow === 'questionnaire' && questionnaireUqId && (
                  <div>
                    <div className="alert alert-info mb-4">
                      <i className="fas fa-info-circle me-2"></i>
                      <strong>Step 1:</strong> Please complete your profile to help us match you with the best tutoring experience.
                    </div>
                    <StaticQuestionnaireWrapper
                      templateId={selectedPlan.name.toLowerCase().includes('trial') ? 'tmpl_trial' :
                        selectedPlan.name.toLowerCase().includes('basic') ? 'tmpl_basic' :
                          selectedPlan.name.toLowerCase().includes('essential') ? 'tmpl_essential' :
                            selectedPlan.name.toLowerCase().includes('premium') ? 'tmpl_premium' : 'tmpl_standard'}
                      onComplete={handleQuestionnaireComplete}
                      uqId={questionnaireUqId}
                      initialAnswers={questionnaireAnswers}
                    />
                  </div>
                )}

                {/* Payment Flow */}
                {currentFlow === 'payment' && (
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="fw-bold mb-3">Selected Package Details</h6>
                      <div className="card bg-light">
                        <div className="card-body">
                          <h5 className="card-title">{selectedPlan.name}</h5>
                          {selectedPlan.description && <p className="card-text">{selectedPlan.description}</p>}
                          <p><strong>Price:</strong> ${selectedPlan.price} {selectedPlan.currency}</p>
                          <p><strong>Duration:</strong> {selectedPlan.duration_hours} hours</p>
                          <p><strong>Sessions:</strong> {selectedPlan.sessions_included} sessions</p>
                          <p><strong>Hours per session:</strong> {selectedPlan.hours_per_session}</p>
                          <p className="mb-0"><strong>Max students:</strong> {selectedPlan.max_students_per_session} per session</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h6 className="fw-bold mb-3">Payment Information</h6>
                      <div className="alert alert-success mb-3">
                        <i className="fas fa-check-circle me-2"></i>
                        Profile completed! Your questionnaire responses have been saved.
                      </div>

                      <form>
                        <div className="mb-3">
                          <label className="form-label">Payment Method <span className="text-danger">*</span></label>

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
                                  <div className="alert alert-info mt-2">
                                    <i className="fas fa-info-circle me-2"></i>
                                    <strong>Recommended:</strong> Use test payment methods to avoid payment configuration issues. These are safe for development and testing.
                                  </div>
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
                          <label className="form-label">Additional Notes (Optional)</label>
                          <textarea
                            className="form-control"
                            rows={3}
                            placeholder="Any additional notes or special requirements..."
                            value={bookingForm.additional_notes}
                            onChange={(e) => handleBookingFormChange('additional_notes', e.target.value)}
                          />
                          <small className="form-text text-muted">
                            Optional: Add any special requirements not covered in your questionnaire responses.
                          </small>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                {currentFlow === 'questionnaire' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleBackToPlans}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled
                    >
                      Complete questionnaire to continue
                    </button>
                  </>
                )}

                {currentFlow === 'payment' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={handleBackToQuestionnaire}
                    >
                      <i className="fas fa-arrow-left me-2"></i>
                      Back to Questionnaire
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleBackToPlans}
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
                          Complete Booking
                        </>
                      )}
                    </button>
                  </>
                )}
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
                <div className="row">
                  <div className="col-md-6">
                    <div className="card">
                      <div className="card-body">
                        <h6 className="card-title mb-3">Create Real Payment Method</h6>
                        <p className="text-muted mb-3">Enter your card details to create a real payment method:</p>

                        <Elements stripe={stripePromise}>
                          <DirectPaymentMethodForm onPaymentMethodCreated={handlePaymentMethodCreated} />
                        </Elements>

                        <div className="alert alert-info mt-3">
                          <i className="fas fa-shield-alt me-2"></i>
                          <strong>Secure:</strong> Your card information is processed securely by Stripe.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="card">
                      <div className="card-body">
                        <h6 className="card-title mb-3">Or Use Test Payment Methods</h6>
                        <p className="text-muted mb-3">Choose from test payment methods for development:</p>

                        <div className="d-grid gap-2">
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => handlePaymentMethodCreated('pm_card_visa')}
                          >
                            <i className="fab fa-cc-visa me-2"></i>
                            Visa Test Card (**** 4242)
                          </button>
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => handlePaymentMethodCreated('pm_card_mastercard')}
                          >
                            <i className="fab fa-cc-mastercard me-2"></i>
                            Mastercard Test (**** 5555)
                          </button>
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => handlePaymentMethodCreated('pm_card_amex')}
                          >
                            <i className="fab fa-cc-amex me-2"></i>
                            Amex Test Card (**** 0005)
                          </button>
                        </div>

                        <div className="alert alert-warning mt-3">
                          <i className="fas fa-info-circle me-2"></i>
                          <strong>Note:</strong> Test methods for development only.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HomeworkPlans;
