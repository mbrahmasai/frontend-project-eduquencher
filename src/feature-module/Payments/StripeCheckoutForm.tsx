import React, { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

interface StripeCheckoutFormProps {
  clientSecret: string;
  onPaymentSuccess: (paymentIntent?: any) => void;
  paymentType?: string; // Add payment type prop
}

const StripeCheckoutForm: React.FC<StripeCheckoutFormProps> = ({
  clientSecret,
  onPaymentSuccess,
  paymentType,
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

    // Validate client secret format - support both payment intents and setup intents
    if (!clientSecret || 
        (!clientSecret.includes('_secret_') || 
         (!clientSecret.startsWith('pi_') && 
          !clientSecret.startsWith('seti_') && 
          !clientSecret.startsWith('sub_') &&
          !clientSecret.startsWith('si_')))) {
      setError("Invalid Stripe client secret. Please try again or contact support.");
      setLoading(false);
      return;
    }

    // Handle different types of Stripe confirmations based on client secret type
    let result;
    if (clientSecret.startsWith('pi_')) {
      // Payment Intent - for one-time payments
      result = await stripe.confirmPayment({
        elements,
        confirmParams: {},
        redirect: "if_required",
      });
    } else if (clientSecret.startsWith('seti_') || clientSecret.startsWith('si_')) {
      // Setup Intent - for subscriptions and future payments
      result = await stripe.confirmSetup({
        elements,
        confirmParams: {
          return_url: window.location.origin + '/payment-success',
        },
        redirect: "if_required",
      });
    } else {
      // Generic confirmation for other payment types
      result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + '/payment-success',
        },
        redirect: "if_required",
      });
    }

    // Handle the different response types properly
    const stripeError = result.error;
    let paymentIntent = null;
    let setupIntent = null;

    if ('paymentIntent' in result) {
      paymentIntent = result.paymentIntent;
    }
    if ('setupIntent' in result) {
      setupIntent = result.setupIntent;
    }

    if (stripeError) {
      // Provide more specific error messages for subscriptions
      if (paymentType === 'subscription' && stripeError.code === 'card_declined') {
        setError("Your card was declined. Please try a different card or contact your bank.");
      } else if (paymentType === 'subscription' && stripeError.code === 'incomplete_cvc') {
        setError("Your card's security code is incomplete. Please enter the complete CVC.");
      } else {
        setError(stripeError.message || "Payment failed.");
      }
    } else if ((paymentIntent && paymentIntent.status === "succeeded") || 
               (setupIntent && (setupIntent.status === "succeeded" || setupIntent.status === "requires_action"))) {
      console.log("Payment/Setup successful, calling onPaymentSuccess callback");
      // Don't show success message for subscriptions, let the parent handle navigation
      if (paymentType !== 'subscription') {
        setSuccess(paymentType === 'subscription' ? "Subscription setup successful!" : "Payment successful!");
      }
      // Immediately call the success callback
      onPaymentSuccess(paymentIntent || setupIntent);
    } else {
      setError(paymentType === 'subscription' ? "Subscription setup could not be completed." : "Payment could not be completed.");
    }
    setLoading(false);
  };


  // Configure PaymentElement options based on payment type
  const options = {
    layout: {
      type: 'tabs' as const,
      defaultCollapsed: false,
    },
    // For subscriptions, we might want different default payment methods
    ...(paymentType === 'subscription' && {
      payment_method_types: ['card'],
      usage: 'off_session',
    }),
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <label className="form-label mb-2">Payment Details</label>
      <div className="mb-3 border rounded p-2 bg-light">
        <PaymentElement options={options} />
      </div>
      <button className="btn btn-primary w-100" type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : (paymentType === 'subscription' ? "Subscribe" : "Pay")}
      </button>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
      {success && <div className="alert alert-success mt-3">{success}</div>}
    </form>
  );
};

export default StripeCheckoutForm;
