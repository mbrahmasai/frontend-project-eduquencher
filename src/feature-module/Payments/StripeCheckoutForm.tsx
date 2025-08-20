import React, { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

interface StripeCheckoutFormProps {
  clientSecret: string;
  onPaymentSuccess: (paymentIntent?: any) => void;
}

const StripeCheckoutForm: React.FC<StripeCheckoutFormProps> = ({
  clientSecret,
  onPaymentSuccess,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (!stripe || !elements) {
      setError("Stripe.js has not loaded yet.");
      setLoading(false);
      return;
    }

    if (!clientSecret || !clientSecret.startsWith('pi_') || !clientSecret.includes('_secret_')) {
      setError("Invalid Stripe client secret. Please try again or contact support.");
      setLoading(false);
      return;
    }

    // Use PaymentElement to support all payment methods
    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {},
      redirect: "if_required",
    });

    if (stripeError) {
      setError(stripeError.message || "Payment failed.");
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      setSuccess("Payment successful!");
      onPaymentSuccess(paymentIntent);
    } else {
      setError("Payment could not be completed.");
    }
    setLoading(false);
  };


  const options = {
    layout: {
      type: 'tabs' as const,
      defaultCollapsed: false,
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <label className="form-label mb-2">Payment Details</label>
      <div className="mb-3 border rounded p-2 bg-light">
        <PaymentElement options={options} />
      </div>
      <button className="btn btn-primary w-100" type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : "Pay"}
      </button>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
      {success && <div className="alert alert-success mt-3">{success}</div>}
    </form>
  );
};

export default StripeCheckoutForm;
