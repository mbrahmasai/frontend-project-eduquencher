import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import StripeCheckoutForm from "./StripeCheckoutForm";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);
interface StripePaymentProps { 
  clientSecret: string;
  onPaymentSuccess: () => void;
}
const StripePaymentPage: React.FC<StripePaymentProps> = ({
  clientSecret,
  onPaymentSuccess,
}) => {
  return (
    <div className="container py-5">
      <h2 className="mb-4">Stripe Payment</h2>
      <Elements stripe={stripePromise}>
        <StripeCheckoutForm
          clientSecret={clientSecret}
          onPaymentSuccess={onPaymentSuccess}
        />
      </Elements>
    </div>
  );
};

export default StripePaymentPage;
