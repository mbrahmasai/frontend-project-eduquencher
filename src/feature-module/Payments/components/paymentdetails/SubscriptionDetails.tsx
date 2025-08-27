import React from "react";

interface SubscriptionDetailsProps {
  subscriptionresponse: any;
}

const SubscriptionDetails: React.FC<SubscriptionDetailsProps> = ({ subscriptionresponse }) => {
  const data = subscriptionresponse?.data || {};
  return (
    <div className="mb-3 p-4 bg-white rounded-4 shadow border">
      <h3 className="fw-bold text-success mb-3">
        <i className="fa fa-check-circle me-2" /> Subscription Successful
      </h3>
      <div className="mb-3 text-secondary">{subscriptionresponse?.message}</div>
      <div className="row g-3">
        {/* <div className="col-md-6">
          <div className="p-3 bg-light rounded-3 border">
            <h6 className="fw-semibold mb-2">Subscription ID</h6>
            <div className="fw-bold text-dark">{data.subscriptionId}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-3 bg-light rounded-3 border">
            <h6 className="fw-semibold mb-2">Payment Intent ID</h6>
            <div className="fw-bold text-dark">{data.paymentIntentId}</div>
          </div>
        </div> */}
        <div className="col-md-6">
          <div className="p-3 bg-light rounded-3 border">
            <h6 className="fw-semibold mb-2">Status</h6>
            <span className="badge bg-success fs-6">{data.status}</span>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-3 bg-light rounded-3 border">
            <h6 className="fw-semibold mb-2">Trial Period</h6>
            <div className="fw-bold text-dark">{new Date(data.trialStart).toLocaleDateString()} - {new Date(data.trialEnd).toLocaleDateString()}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-3 bg-light rounded-3 border">
            <h6 className="fw-semibold mb-2">Next Billing Date</h6>
            <div className="fw-bold text-dark">{new Date(data.nextBillingDate).toLocaleDateString()}</div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-3 bg-light rounded-3 border">
            <h6 className="fw-semibold mb-2">Next Charge Amount</h6>
            <div className="fw-bold text-dark">{data.currency?.toUpperCase()} {data.nextChargeAmount}</div>
          </div>
        </div>
      </div>
      <div className="mt-4 p-3 bg-warning bg-opacity-25 rounded-3 border border-warning">
        <h6 className="fw-bold text-black mb-2">NOTE:</h6>
        <div className="mb-2">
          <span className="fw-bold text-primary" style={{ background: '#fffbe6', padding: '6px 12px', borderRadius: '6px', border: '1px solid #ffe58f' }}>
            Stripe may temporarily charge <span style={{ color: '#d4380d', fontWeight: 700, background: '#fff1f0', padding: '2px 8px', borderRadius: '4px', border: '1px solid #ffa39e' }}>$0.50</span> to verify your card. <span style={{ color: '#389e0d', fontWeight: 700 }}>This is not a fee</span>—the amount will be <span style={{ color: '#389e0d', fontWeight: 700 }}>automatically refunded</span> to your card shortly after verification.
          </span>
        </div>
        <div className="mb-2 text-dark">Cancel anytime by visiting the settings page in your account.</div>
        <div className="mb-2 text-danger">No refunds or credits for partial subscription periods unless required by law.</div>
        <div className="mb-2 text-dark">By clicking “Start subscription” you agreed to our Terms and authorized monthly recurring charges of {data.currency?.toUpperCase()} {data.nextChargeAmount}/month (plus applicable taxes).</div>
        <div className="mb-2 text-dark">Cancel prior to the start of any future billing periods to avoid future charges.</div>
      </div>
    </div>
  );
};

export default SubscriptionDetails;
