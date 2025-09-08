import React, { useState } from "react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";

interface GetPaymentMethodIdProps {
  clientSecret: string;
  onPaymentMethodCreated: (paymentMethodId: string) => void;
}

const GetPaymentMethodId: React.FC<GetPaymentMethodIdProps> = ({ clientSecret, onPaymentMethodCreated }) => {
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
    // Use PaymentElement to confirm payment and get payment method ID
    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // You can optionally pass a return_url here if needed
      },
      redirect: "if_required",
    });
    if (result.error) {
      setError(result.error.message || "Failed to confirm payment.");
    } else if (result.paymentIntent && result.paymentIntent.payment_method) {
      onPaymentMethodCreated(result.paymentIntent.payment_method as string);
    } else {
      setError("Could not retrieve payment method ID.");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <label className="form-label mb-2">Enter Payment Details</label>
      <div className="mb-3 border rounded p-2 bg-light">
        <PaymentElement />
      </div>
      <button className="btn btn-primary w-100" type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : "Get Payment Method ID"}
      </button>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
    </form>
  );
};

export default GetPaymentMethodId;
