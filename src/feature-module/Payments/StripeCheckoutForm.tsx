import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

interface StripeCheckoutFormProps {
  clientSecret: string;
  onPaymentSuccess: () => void;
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

    // You should create a PaymentIntent on your backend and get its clientSecret
    // For demo, we'll use a placeholder

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setError("Card element not found.");
      setLoading(false);
      return;
    }

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
      },
    });

    if (stripeError) {
      setError(stripeError.message || "Payment failed.");
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      setSuccess("Payment successful!");
      onPaymentSuccess();
    } else {
      setError("Payment could not be completed.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <label className="form-label mb-2">Card Details</label>
      <div className="mb-3 border rounded p-2 bg-light">
        <CardElement options={{ hidePostalCode: true }} />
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
