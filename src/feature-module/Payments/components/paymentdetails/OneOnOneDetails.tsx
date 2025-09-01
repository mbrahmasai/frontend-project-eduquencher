import React from "react";
import { useNavigate } from "react-router-dom";
import { all_routes } from "../../../router/all_routes";

interface MeetingDetails {
  platform: string;
  url: string;
  meeting_id: string;
  password: string;
}

interface SlotDetails {
  id: string;
  tutor_id: string;
  tutor_name: string | null;
  tutor_photo: string | null;
  tutor_title: string;
  subject: string;
  class_level: string;
  scheduled_at: string;
  duration_minutes: number;
  hourly_rate: string;
  currency: string;
  meeting_details: MeetingDetails;
}

interface CostBreakdown {
  session_fee: number;
  platform_fee: number;
  tax_amount: number;
  discount_amount: number;
  discount_description: string;
  discount_details: any;
  credits_used: number;
  subtotal: number;
  total_amount: number;
  currency: string;
}

interface PaymentSummary {
  amount_to_pay: number;
  credits_available: number;
  credits_to_use: number;
  payment_required: boolean;
}

interface Policies {
  can_cancel: boolean;
  can_reschedule: boolean;
  cancellation_hours: number;
  reschedule_hours: number;
}

interface OneOnOneDetailsProps {
  costDetails: {
    slot_details: SlotDetails;
    cost_breakdown: CostBreakdown;
    payment_summary: PaymentSummary;
    policies: Policies;
  };
  bookingDetails: any;
}

const OneOnOneDetails: React.FC<OneOnOneDetailsProps> = ({ costDetails, bookingDetails }) => {
  const navigate = useNavigate();
  if (!costDetails) return null;
  const { slot_details, cost_breakdown, payment_summary, policies } = costDetails;
  const handleClick = () => {
    navigate(all_routes.getmylearnerbookings);
  }
  return (
    <div className="row">
      {/* Left Side: Slot & Tutor Details */}
      <div className="col-md-7 mb-4">
        <h4 className="mb-3">1-on-1 Session Details</h4>
        <div className="card mb-3">
          <div className="card-body">
            <div className="mb-2"><strong>Subject:</strong> {slot_details.subject}</div>
            <div className="mb-2"><strong>Class Level:</strong> {slot_details.class_level}</div>
            <div className="mb-2"><strong>Scheduled At:</strong> {new Date(slot_details.scheduled_at).toLocaleString()}</div>
            <div className="mb-2"><strong>Duration:</strong> {slot_details.duration_minutes} minutes</div>
            <div className="mb-2"><strong>Tutor:</strong> {slot_details.tutor_title}</div>
            {/* Optionally show tutor name/photo if available */}
            {slot_details.tutor_name && <div className="mb-2"><strong>Tutor Name:</strong> {slot_details.tutor_name}</div>}
            {slot_details.tutor_photo && <img src={slot_details.tutor_photo} alt="Tutor" className="mb-2" style={{maxWidth: 80, borderRadius: 8}} />}
            <div className="mb-2"><strong>Meeting Platform:</strong> {slot_details.meeting_details.platform}</div>
            <div className="mb-2"><strong>Meeting URL:</strong> <a href={slot_details.meeting_details.url} target="_blank" rel="noopener noreferrer">Join Session</a></div>
          </div>
        </div>
        {/* Booking Details if available */}
        {/* {bookingDetails && (
          <div className="card mb-3">
            <div className="card-body">
              <strong>Booking Details:</strong>
              <pre className="bg-light p-2 rounded">{JSON.stringify(bookingDetails, null, 2)}</pre>
            </div>
          </div>
        )} */}
        {/* Policies */}
        <div className="card">
          <div className="card-body">
            <h5>Policies</h5>
            <div><strong>Can Cancel:</strong> {policies.can_cancel ? "Yes" : "No"}</div>
            <div><strong>Can Reschedule:</strong> {policies.can_reschedule ? "Yes" : "No"}</div>
            <div><strong>Cancellation Window:</strong> {policies.cancellation_hours} hours</div>
            <div><strong>Reschedule Window:</strong> {policies.reschedule_hours} hours</div>
          </div>
        </div>
      </div>
      {/* Right Side: Cost Breakdown & Payment Summary */}
      <div className="col-md-5 mb-4">
        <h5 className="mb-2">Cost Breakdown</h5>
        <table className="table table-bordered mb-3">
          <tbody>
            <tr><td>Session Fee</td><td>{cost_breakdown.session_fee}</td></tr>
            <tr><td>Platform Fee</td><td>{cost_breakdown.platform_fee}</td></tr>
            <tr><td>Tax Amount</td><td>{cost_breakdown.tax_amount}</td></tr>
            <tr><td>Discount</td><td>{cost_breakdown.discount_amount}</td></tr>
            <tr><td>Credits Used</td><td>{cost_breakdown.credits_used}</td></tr>
            <tr className="table-success"><td><strong>Total</strong></td><td><strong>{cost_breakdown.total_amount} {cost_breakdown.currency}</strong></td></tr>
          </tbody>
        </table>
        <h5 className="mb-2">Payment Summary</h5>
        <div className="card">
          <div className="card-body">
            <div><strong>Amount to Pay:</strong> {payment_summary.amount_to_pay} {cost_breakdown.currency}</div>
            <div><strong>Credits Available:</strong> {payment_summary.credits_available}</div>
            <div><strong>Credits to Use:</strong> {payment_summary.credits_to_use}</div>
            <div><strong>Payment Required:</strong> {payment_summary.payment_required ? "Yes" : "No"}</div>
          </div>
        </div>

      </div>
      <button className="btn btn-primary mt-4" onClick={() => handleClick()}>Go to sessions</button>

    </div>
  );
};

export default OneOnOneDetails;
