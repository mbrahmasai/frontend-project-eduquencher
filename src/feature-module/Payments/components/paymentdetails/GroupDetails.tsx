import React from "react";
import { all_routes } from "../../../router/all_routes";
import { useNavigate } from "react-router-dom";

interface MeetingDetails {
  platform: string;
  url: string | null;
  meeting_id: string | null;
  password: string | null;
}

interface SessionDetails {
  session_id: string;
  title: string;
  subject: string;
  scheduled_at: string;
  duration_minutes: number;
  remaining_spots: number;
  meeting_details: MeetingDetails;
}

interface CostBreakdown {
  session_fee: number;
  platform_fee: number;
  tax_amount: number;
  discount_amount: number;
  credits_used: number;
  total_amount: number;
}

interface GroupDetailsProps {
  session: {
    payment_required: boolean;
    client_secret: string;
    payment_intent_id: string;
    total_amount: number;
    currency: string;
    cost_breakdown: CostBreakdown;
    session_details: SessionDetails;
  };
}

const GroupDetails: React.FC<GroupDetailsProps> = ({ session }) => {
  const navigate = useNavigate();
  const { total_amount, currency, cost_breakdown, session_details } = session;
    const handleClick = () => {
      navigate(all_routes.getmylearnerbookings);
    }
  return (
    <div className="row">
      {/* Left Side: Session Details & Payment Info */}
      <div className="col-md-7 mb-4">
        <h4 className="mb-3">Group Session Payment</h4>
        <div className="card mb-3">
          <div className="card-body">
            {/* <div className="mb-2"><strong>Payment Required:</strong> {payment_required ? "Yes" : "No"}</div> */}
            {/* Removed sensitive info: payment_intent_id, client_secret */}
            <div className="mb-2"><strong>Total Amount:</strong> {total_amount} {currency}</div>
          </div>
        </div>
        <h5 className="mb-2">Session Details</h5>
        <div className="card">
          <div className="card-body">
            <div className="mb-2"><strong>Title:</strong> {session_details.title}</div>
            <div className="mb-2"><strong>Subject:</strong> {session_details.subject}</div>
            <div className="mb-2"><strong>Scheduled At:</strong> {new Date(session_details.scheduled_at).toLocaleString()}</div>
            <div className="mb-2"><strong>Duration:</strong> {session_details.duration_minutes} minutes</div>
            <div className="mb-2"><strong>Remaining Spots:</strong> {session_details.remaining_spots}</div>
            <div className="mb-2"><strong>Meeting Platform:</strong> {session_details.meeting_details.platform}</div>
          </div>
        </div>
        {/* Payment methods can be rendered below if needed */}
      </div>
      {/* Right Side: Cost Breakdown */}
      <div className="col-md-5 mb-4">
        <h5 className="mb-2">Cost Breakdown</h5>
        <table className="table table-bordered mb-3">
          <tbody>
            <tr><td>Session Fee</td><td>{cost_breakdown.session_fee}</td></tr>
            <tr><td>Platform Fee</td><td>{cost_breakdown.platform_fee}</td></tr>
            <tr><td>Tax Amount</td><td>{cost_breakdown.tax_amount}</td></tr>
            <tr><td>Discount</td><td>{cost_breakdown.discount_amount}</td></tr>
            <tr><td>Credits Used</td><td>{cost_breakdown.credits_used}</td></tr>
            <tr className="table-success"><td><strong>Total</strong></td><td><strong>{cost_breakdown.total_amount} {currency}</strong></td></tr>
          </tbody>
        </table>
      </div>
      <button className="btn btn-primary mt-4" onClick={() => handleClick()}>Go to sessions</button>

    </div>
  );
};

export default GroupDetails;
