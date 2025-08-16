import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import StripeCheckoutForm from "./StripeCheckoutForm";
import { useLocation, useNavigate } from "react-router-dom";
import { all_routes } from "../router/all_routes";
import apiService from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

const StripePaymentPage: React.FC = () => {
  const location = useLocation();
  const {idToken} = useAuth();
  const navigate = useNavigate();
  const {
    clientSecret,
    costDetails,
    totalAmount,
    currency,
    paymentIntentId,
    metadata,
    bookingDetails,
    // add other payment info as needed
    onPaymentSuccess,
    session,
  } = location.state || {};

  if (!clientSecret) {
    return (
      <div className="container py-5">
        <h2 className="mb-4">Stripe Payment</h2>
        <div className="alert alert-danger">Missing payment information. Please try again.</div>
      </div>
    );
  }

  const handlePaymentSuccess = async () => {
    if (typeof onPaymentSuccess === "function") {
      onPaymentSuccess();
    }
    // Optionally redirect or show confirmation
    if (costDetails?.slot_details) {
      console.log("Booking cost details:", costDetails.slot_details.id);
      const res = await apiService.bookOneOnOneSession({
        stripePaymentIntentId: paymentIntentId,
        availabilitySlotId: costDetails.slot_details.id,
        paymentMethodId: "pm_card_visa", // or use actual payment method ID if available
        sessionTopic: "topic", // replace with actual topic
        selectedDuration: costDetails.slot_details.duration_minutes || 60,
      }, idToken || '');

      if (res.error) {
        console.error("Booking error:", res.error);
      }
      console.log("Booking Response:", res);
    } else {

        try {
          const response = await apiService.confirmGroupSessionPayment(
            paymentIntentId ?? "",
            session!.sessionId,
            "",
            "",
            false,
            0,
            idToken ?? ""
          );
      
          if (response.success) {
            navigate(all_routes.sessionConfirmation, {
              state: {
                bookingStatus: "success",
                bookingReference: response.data.booking.booking_reference,
                course: session
              }
            });
          } else {
            navigate(all_routes.sessionConfirmation, {
              state: {
                bookingStatus: "failure",
                bookingReference: response.booking_reference || null,
                course: session
              }
            });
          }
        } catch (err) {
          console.error("Payment confirmation error:", err);
          navigate(all_routes.sessionConfirmation, {
            state: {
              bookingStatus: "failure",
              bookingReference: null,
              course: session
            }
          });
        }
      };
    navigate(all_routes.paymentSuccess, { state: { paymentIntentId, totalAmount, currency, bookingDetails } });
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Stripe Payment</h2>
      <div className="mb-3">
        <strong>Amount:</strong> {totalAmount} {currency}
      </div>
      <div className="mb-3">
        <strong>Payment Intent ID:</strong> {paymentIntentId}
      </div>
      <div className="mb-3">
        <strong>Metadata:</strong>
        <pre className="bg-light p-2 rounded">{JSON.stringify(metadata, null, 2)}</pre>
      </div>
      <div className="mb-3">
        <strong>Cost Details:</strong>
        <pre className="bg-light p-2 rounded">{JSON.stringify(costDetails, null, 2)}</pre>
      </div>
      {/* Optionally display more booking/payment details here */}
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <StripeCheckoutForm
          clientSecret={clientSecret}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </Elements>
    </div>
  );
};

export default StripePaymentPage;
