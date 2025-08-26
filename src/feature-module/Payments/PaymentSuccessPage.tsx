import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SubscriptionDetails from "./components/paymentdetails/SubscriptionDetails";
import OneOnOneDetails from "./components/paymentdetails/OneOnOneDetails";
import GroupDetails from "./components/paymentdetails/GroupDetails";
import { all_routes } from "../router/all_routes";

const PaymentSuccessPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    payment_intent_id,
    total_amount,
    currency,
    bookingDetails,
    paymentType,
    subscriptionresponse,
    costDetails,
    session
  } = location.state || {};

  return (
    <div className="container py-5 text-center">
      <h2 className="mb-4 text-success">Payment Successful!</h2>
      {/* <div className="mb-3">
        <strong>Amount Paid:</strong> {total_amount} {currency}
      </div> */}
      {/* Optionally show payment ID if not sensitive */}
      {/* {payment_intent_id && (
        <div className="mb-3">
          <strong>Payment ID:</strong> {payment_intent_id}
        </div>
      )} */}
      {/* Conditional rendering based on payment type using components */}
      {paymentType === "subscription" && (
        <SubscriptionDetails subscriptionresponse={subscriptionresponse} />
      )}
      {paymentType === "1on1" && (
        <OneOnOneDetails costDetails={costDetails} bookingDetails={costDetails} />
      )}
      {paymentType === "group" && (
        <GroupDetails session={session} />
      )}
      <button className="btn btn-primary mt-4" onClick={() => navigate(all_routes.instructorsettings)}>Go to Dashboard</button>
    </div>
  );
};

export default PaymentSuccessPage;