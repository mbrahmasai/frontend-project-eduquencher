import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { all_routes } from "../router/all_routes";

const StripeRedirectHandler: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Get Stripe redirect parameters
    const paymentIntent = searchParams.get('payment_intent');
    const paymentIntentClientSecret = searchParams.get('payment_intent_client_secret');
    const setupIntent = searchParams.get('setup_intent');
    const setupIntentClientSecret = searchParams.get('setup_intent_client_secret');
    const redirectStatus = searchParams.get('redirect_status');

    if (redirectStatus === 'succeeded') {
      // Redirect to success page with basic info
      navigate(all_routes.paymentSuccess, {
        state: {
          paymentIntentId: paymentIntent || setupIntent,
          clientSecret: paymentIntentClientSecret || setupIntentClientSecret,
          paymentType: setupIntent ? 'subscription' : 'payment',
          redirectStatus,
        },
        replace: true
      });
    } else {
      // Redirect to home or error page for failed payments
      navigate('/', { replace: true });
    }
  }, [navigate, searchParams]);

  return (
    <div className="container py-5 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3">Processing your payment...</p>
    </div>
  );
};

export default StripeRedirectHandler;
