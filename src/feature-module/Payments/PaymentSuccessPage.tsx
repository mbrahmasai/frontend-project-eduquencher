import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentSuccessPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { payment_intent_id, total_amount, currency, bookingDetails } = location.state || {};

  return (
    <div className="container py-5 text-center">
      <h2 className="mb-4 text-success">Payment Successful!</h2>
      <div className="mb-3">
        <strong>Amount Paid:</strong> {total_amount} {currency}
      </div>
      {payment_intent_id && (
        <div className="mb-3">
          <strong>Payment ID:</strong> {payment_intent_id}
        </div>
      )}
      {/* Optionally show booking details */}
      {bookingDetails && (
        <div className="mb-3">
          <strong>Booking Details:</strong>
          <pre className="bg-light p-2 rounded">{JSON.stringify(bookingDetails, null, 2)}</pre>
        </div>
      )}
      <button className="btn btn-primary mt-4" onClick={() => navigate("/")}>
        Go to Home
      </button>
    </div>
  );
};

export default PaymentSuccessPage;