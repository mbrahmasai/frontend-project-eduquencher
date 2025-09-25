import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import { Link, Routes, useNavigate } from "react-router-dom";
import { all_routes } from "../../router/all_routes";
import { apiService } from "../../../services/api/api.service";
import { useAuth } from "../../../context/AuthContext";
import { Elements, useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '');

function PaymentMethodModal({ open, onClose, onPaymentMethodCreated, plan }: { open: boolean, onClose: () => void, onPaymentMethodCreated: (paymentMethodId: string) => void, plan?: any }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    if (!stripe || !elements) {
      setError('Stripe not loaded');
      setLoading(false);
      return;
    }
    const cardElement = elements.getElement(CardElement);
    const result = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement!,
    });
    if (result.error) {
      setError(result.error.message || 'Failed to create payment method');
    } else if (result.paymentMethod) {
      onPaymentMethodCreated(result.paymentMethod.id);
      onClose();
    }
    setLoading(false);
  };

  if (!open) return null;
  return (
    <div className="modal show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4">
          <div className="modal-header bg-primary text-white rounded-top-4 border-0">
            <h5 className="modal-title fw-bold text-white">Enter Card Details</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              {/* Plan Info */}
              {plan && (
                <div className="mb-4 p-3 border-0 rounded-3 bg-light shadow-sm">
                  <h6 className="mb-2 fw-semibold text-primary">{plan.name}</h6>
                  <div className="mb-2">
                    <span className="fs-2 fw-bold text-dark" style={{ letterSpacing: '1px' }}>
                      {plan.price || plan.price > 0 ? `${plan.currency}${plan.price}` : 'Price not available'}
                    </span>
                    {plan.billing_interval && (
                      <span className="ms-2 text-muted fs-3">/ {plan.billing_interval}</span>
                    )}
                  </div>
                  {Array.isArray(plan.plan_features) && plan.plan_features.length > 0 ? (
                    <ul className="mb-2 ps-3">
                      {plan.plan_features.map((feature: any, idx: number) => (
                        <li key={feature.id || idx} className="text-secondary mb-1">
                          <i className="fa fa-check-circle me-2" />{feature.name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="text-muted">No extra features</div>
                  )}
                  <div className="bg-warning bg-opacity-25 border border-warning rounded-3 p-3 mt-3">
                    <h6 className="fw-bold text-black mb-2">NOTE:</h6>
                    <div className="mb-2 text-dark">Cancel anytime by visiting the settings page in your account.</div>
                    <div className="mb-2 text-danger">No refunds or credits for partial subscription periods unless required by law.</div>
                    <div className="mb-2 text-dark">By clicking “Start subscription” you agree to our <Link to={`${all_routes.termsConditions}#subscription-terms`} className="text-secondary fw-bold">Terms</Link> and authorize Monthly recurring charges of {plan.price}/month (plus applicable taxes) starting today.</div>
                    <div className="mb-2 text-dark">Cancel prior to the start of any future billing periods to avoid future charges.</div>
                  </div>
                </div>
              )}
              <div className="mb-3 p-3 bg-white rounded-3 border shadow-sm">
                <CardElement options={{ hidePostalCode: true }} />
              </div>
              {error && <div className="text-danger mt-2 text-center">{error}</div>}
            </div>
            <div className="modal-footer border-0 pb-4 pt-0 d-flex justify-content-end">
              <button type="submit" className="btn btn-primary px-4 py-2 fw-semibold shadow-sm" disabled={loading}>Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const PricePlanning = () => {
  // Modal for buy error
  const BuyErrorModal = ({ open, message, onClose }: { open: boolean; message: string; onClose: () => void }) => (
    <div className={`modal fade${open ? ' show d-block' : ''}`} tabIndex={-1} style={{ background: open ? 'rgba(0,0,0,0.3)' : 'none' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body text-center">
            <span className="avatar avatar-lg rounded-circle mb-2 bg-danger-transparent">
              <i className="isax isax-close-circle text-danger fs-24" />
            </span>
            <div>
              <h4 className="mb-2 text-danger">Alert</h4>
              <p className="mb-3">{message}</p>
              <button className="btn btn-secondary rounded-pill" onClick={onClose}>
                OK
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  const route = all_routes;
  const navigate = useNavigate();
  const { idToken } = useAuth(); // Assuming useAuth is imported from context
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      setError(null);
      try {
        // Replace with your token logic
        const token = localStorage.getItem('accessToken') || '';
        const response = await apiService.getSubscriptions(token);
        // Use response.data as the plans array
        // Filter out the 'User' plan
        const filteredPlans = (response.data || []).filter((plan: any) => plan.name !== 'User');
        console.log("Fetched subscription plans:", filteredPlans);
        console.log("Plan IDs available:", filteredPlans.map((plan: any) => ({ name: plan.name, id: plan.id, priceId: plan.priceId })));
        setPlans(filteredPlans);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch plans');
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId: string, paymentMethodId: string, name: string) => {
    setLoading(true);
    setError(null);
    try {
      const token = idToken || '';
      if (!token) {
        navigate(route.login);
        return;
      }

      const body = {
        planId,
        paymentMethodId,
      };
      console.log("Sending subscription request with planId:", planId);
      console.log("Full request body:", body);
      const response = await apiService.subscribePlan(body, token);
      console.log("Subscription API response:", response);
      console.log("Response success:", response.success);
      console.log("Response clientSecret:", response.clientSecret);
      
      // Force navigation regardless of response format - for debugging
      if (response && (response.success || response.message)) {
        console.log("Forcing navigation to payment success page...");
        
        // Use setTimeout to ensure navigation happens after any alerts
        setTimeout(() => {
          navigate(route.paymentSuccess, { 
            state: { 
              planId, 
              clientSecret: response.clientSecret || 'debug_secret', 
              subscriptionresponse: response, 
              paymentType: 'subscription',
              totalAmount: response.amount || 0,
              currency: response.currency || 'usd',
              paymentIntentId: response.setupIntentId || response.subscriptionId || 'debug_id',
              role: name
              // role: role
            } 
          });
        }, 100);
        
        console.log("Navigation scheduled successfully");
        return; // Exit early to prevent showing error
      }
      
      if (response.success && response.clientSecret) {
        console.log("Navigating to payment success page...");
        navigate(route.paymentSuccess, { 
          state: { 
            planId, 
            clientSecret: response.clientSecret, 
            subscriptionresponse: response, 
            paymentType: 'subscription',
            totalAmount: response.amount || 0,
            currency: response.currency || 'usd',
            paymentIntentId: response.setupIntentId || response.subscriptionId,

          } 
        });
        console.log("Navigation triggered successfully");
      } else {
        console.log("Subscription failed or missing clientSecret:", response);
        setError(response.message || 'Subscription failed');
      }
    } catch (err: any) {
      setError(err.message || 'Subscription failed');
    } finally {
      setLoading(false);
    }
  };

  const [buyError, setBuyError] = useState<string | null>(null);
  const { apiUser } = useAuth(); // Already imported

  const handleBuyNowClick = (planId: string) => {
    setBuyError(null);
    const token = idToken || '';
    if (!token) {
      // Track intent to buy subscription
      localStorage.setItem('intentToSubscribe', 'true');
      navigate(route.login);
      return;
    }
    // Check if user already has this plan active or trialing
    const userPlans = Array.isArray(apiUser?.data?.subscription_plans) ? apiUser.data.subscription_plans : [];
    const found = userPlans.find((p: any) => p.plan_id === planId && (p.status === 'active' || p.status === 'trialing'));
    if (found) {
      setBuyError('You already have this plan active or in trial.');
      return;
    }
    const plan = plans.find((p) => p.id === planId);
    setSelectedPlan(plan);
    setSelectedPlanId(planId);
    setShowPaymentModal(true);
  };

const handlePaymentMethodCreated = (paymentMethodId: string) => {
  if (selectedPlanId && selectedPlan) {
    handleSubscribe(selectedPlanId, paymentMethodId, selectedPlan.name);
  }
};

  return (
    <>
      {/* <Breadcrumb title="Pricing Plan" /> */}
      <Elements stripe={stripePromise}>
        <PaymentMethodModal
          open={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onPaymentMethodCreated={handlePaymentMethodCreated}
          plan={selectedPlan}
        />
      </Elements>
      <section className="pricing-plan-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 mx-auto">
              <div className="text-center text-white py-3 mb-3 bg-secondary  border-2 border-primary rounded-3">
                  <h2 className="fw-bold py-2 text-white">
                    Join the Early Access Program
                  </h2>
                  <p className="text-white py-2">( First 100 early adopters )</p>
              </div>
              <div >
                {/* <p className="fw-medium text-secondary mb-2">We keep it simple</p> */}
                <h2 className="main-title mb-2 text-center">Choose The Right Plan</h2>
                {/* <p>Improve the way your work, discover a brand new tool and drop the hassle once and for all.</p> */}
                <div className="text-left m-4" style={{ width: '100%', display: 'flex', gap: '32px' }}>
                  <ul className="list-dot" style={{ flex: 1 }}>
                    <li><i className="fa-solid fa-circle fs-6 me-2 text-primary" />3 months for free subscription for all learners and tutors.</li>
                    <li><i className="fa-solid fa-circle fs-6 me-2 text-primary" />A $10 credit per friend/learner you refer.</li>
                  </ul>
                  <ul className="list-dot" style={{ flex: 1 }}>
                    <li>
                      <i className="fa-solid fa-circle fs-6 me-2 text-primary" />
                      Gift cards for{" "}
                      <a
                        href="https://qualtricsxmwbwnfffsf.qualtrics.com/jfe/form/SV_29yvdHyJDdGu9FA"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary fw-semibold"
                      >
                        Providing feedback/testimonials.
                      </a>
                    </li>
                    <li><i className="fa-solid fa-circle fs-6 me-2 text-primary" />And if you’re a tutor — 90% of the earnings for your first few classes.</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
          <div className="row pricing-cover justify-content-center">
            {loading ? (
              <div className="col-12 text-center py-5">Loading plans...</div>
            ) : error ? (
              <div className="col-12 text-center text-danger py-5">{error}</div>
            ) : plans.length === 0 ? (
              <div className="col-12 text-center py-5">No plans available.</div>
            ) : (
              <>
                <BuyErrorModal open={!!buyError} message={buyError || ''} onClose={() => setBuyError(null)} />
                {plans.map((plan: any, idx: number) => {
                  const isContactSales = Number(plan.price) === 0;
                  return (
                    <div className="col-xl-3 col-md-6 px-2 d-flex" key={plan.id || idx}>
                      <div className="pricing-item flex-fill d-flex flex-column h-100">
                        <h5 className="mb-2">{plan.name}</h5>
                        <h1 className="mb-2">
                          {isContactSales ? (
                            <span className="text-primary" style={{ fontWeight: 600, fontSize: '2rem' }}>Call for Price</span>
                          ) : (
                            <>
                              <sup className="fs-24 me-1">{plan.currency}</sup>{plan.price}
                            </>
                          )}
                        </h1>
                        <p>
                          {plan.subscription_type === 'default' ? 'Free access to basic features.' : `Billed ${plan.billing_interval}, ${plan.trial_period_days} days free trial.`}
                        </p>
                        <div className="border-top pt-3 mt-3 flex-grow-1">
                          {Array.isArray(plan.plan_features) && plan.plan_features.length > 0 ? (
                            plan.plan_features.map((feature: any, fidx: number) => (
                              <p className="d-flex align-items-center mb-3" key={feature.id || fidx}>
                                <i className="fa-solid fa-circle fs-5 me-2" />
                                {feature.name}
                              </p>
                            ))
                          ) : (
                            <p className="d-flex align-items-center mb-3 text-muted">
                              <i className="fa-solid fa-circle fs-5 me-2" />
                              No extra features
                            </p>
                          )}
                        </div>
                        {plan.subscription_type === 'default' ? (
                          <Link to={route.courseCheckout} className="btn btn-start-free w-100 mt-auto">
                            Start For Free
                          </Link>
                        ) : (
                          !isContactSales && (
                            <button
                              className="btn btn-start-free w-100 mt-auto"
                              onClick={() => handleBuyNowClick(plan.id)}
                              disabled={loading}
                            >
                              Enroll now
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default PricePlanning;
