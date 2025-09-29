import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SubscriptionDetails from "./components/paymentdetails/SubscriptionDetails";
import OneOnOneDetails from "./components/paymentdetails/OneOnOneDetails";
import GroupDetails from "./components/paymentdetails/GroupDetails";
import { all_routes } from "../router/all_routes";
import { useAuth } from "../../context/AuthContext";
import { handleSubscriptionChange } from "../../core/common/utils/subscriptionUpdates";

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
    session,
    role
  } = location.state || {};

  const { refreshUserData } = useAuth();

    const handleClick = () => {
    navigate(all_routes.getmylearnerbookings);
  }

  // Trigger subscription update notification for subscription payments
  useEffect(() => {
    if (paymentType === "subscription") {
      console.log("Subscription payment successful, notifying about plan updates");
      handleSubscriptionChange();
      
      // Also refresh user data directly for immediate update
      if (refreshUserData) {
        refreshUserData();
      }
    }
  }, [paymentType, refreshUserData]);

  return (
    <div className="container py-5 text-center">
      <h2 className="mb-4 text-secondary">Payment Successful!</h2>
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
        <SubscriptionDetails subscriptionresponse={subscriptionresponse} role={role} />
      )}
      {paymentType === "1on1" && (
        <OneOnOneDetails costDetails={costDetails} bookingDetails={costDetails} />
      )}
      {paymentType === "group" && (
        <GroupDetails session={session} />
      )}
      {paymentType === "1on1" || paymentType === "group" ? (
        // <button className="btn btn-primary mt-4" onClick={() => navigate("/")}>Go to Home</button>
        <button className="btn btn-primary mt-4" onClick={() => handleClick()}>Go to sessions</button>

      ) : (
          null
      )}
    </div>
  );
};

export default PaymentSuccessPage;