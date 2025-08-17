import React, { useEffect, useState } from "react";
import Breadcrumb from "../../../core/common/Breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../core/common/imageWithBasePath";
import { Link, useNavigate } from "react-router-dom";
import { all_routes } from "../../router/all_routes";
import { apiService } from "../../../services/api/api.service";
import { useAuth } from "../../../context/AuthContext";
import { Elements, useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '');

function PaymentMethodModal({ open, onClose, onPaymentMethodCreated }: { open: boolean, onClose: () => void, onPaymentMethodCreated: (paymentMethodId: string) => void }) {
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
    <div className="modal show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Enter Card Details</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <CardElement options={{ hidePostalCode: true }} />
              {error && <div className="text-danger mt-2">{error}</div>}
            </div>
            <div className="modal-footer">
              <button type="submit" className="btn btn-primary" disabled={loading}>Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

const PricePlanning = () => {
  const route = all_routes;
  const navigate = useNavigate();
  const { idToken } = useAuth(); // Assuming useAuth is imported from context
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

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
        setPlans(filteredPlans);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch plans');
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId: string, paymentMethodId: string) => {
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
      const response = await apiService.subscribePlan(body, token);
      // Handle response (success, error, redirect, etc.)
      console.log("Subscription response:", response);
      if (response.success) {
        // Redirect or show success message
        // navigate(route.stripeCheckout, { state: { planId, clientSecret: response.clientSecret } });
        navigate(route.paymentSuccess, { state: { planId, clientSecret: response.clientSecret } });
      } else {
        setError(response.message || 'Subscription failed');
      }
    } catch (err: any) {
      setError(err.message || 'Subscription failed');
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNowClick = (planId: string) => {
    const token = idToken || '';
      if (!token) {
        navigate(route.login);
        return;
      }
    setSelectedPlanId(planId);
    setShowPaymentModal(true);
  };

  const handlePaymentMethodCreated = (paymentMethodId: string) => {
    if (selectedPlanId) {
      handleSubscribe(selectedPlanId, paymentMethodId);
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
        />
      </Elements>
      <section className="pricing-plan-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mx-auto">
              <div className="text-center">
                <p className="fw-medium text-secondary mb-2">We keep it simple</p>
                <h2 className="main-title mb-2">Choose The Right Plan</h2>
                <p>Improve the way your work, discover a brand new tool and drop the hassle once and for all.</p>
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
              plans.map((plan: any, idx: number) => (
                <div className="col-xl-3 col-md-6 px-2 d-flex" key={plan.id || idx}>
                  <div className="pricing-item flex-fill d-flex flex-column h-100">
                    <h5 className="mb-2">{plan.name}</h5>
                    <h1 className="mb-2">
                      <sup className="fs-24 me-1">{plan.currency}</sup>{plan.price}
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
                      <button
                        className="btn btn-start-free w-100 mt-auto"
                        onClick={() => handleBuyNowClick(plan.id)}
                        disabled={loading}
                      >
                        Buy Now
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default PricePlanning;
