import React, { useEffect, useState } from "react";
import apiService from "../../services/api/api.service";
import { useAuth } from "../../context/AuthContext";

interface Payment {
  id: string | number;
  created_at: string;
  amount: number;
  currency: string;
  subject: string;
  tutor_photo?: string;
  tutor_name: string;
  status: string;
  booking_reference: string;
}

const PaymentHistory = () => {
  const { idToken } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [meta, setMeta] = useState({ page: 1, limit: 20, total: 0, pages: 1 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!idToken) return;
    setLoading(true);
    apiService.getPaymentHistory(idToken, meta.page, meta.limit)
      .then(res => {
        console.log('Payment history response:', res);
        setPayments(res.data.payments || []);
        setMeta(res.data.meta || {});
      })
      .catch(err => {
        console.error('Payment history error:', err);
      })
      .finally(() => setLoading(false));
  }, [idToken, meta.page, meta.limit]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h4>Payment History</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Subject</th>
            <th>Tutor</th>
            <th>Status</th>
            <th>Booking Ref</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{new Date(p.created_at).toLocaleString()}</td>
              <td>
                {p.currency} {p.amount}
              </td>
              <td>{p.subject}</td>
              <td>
                {p.tutor_photo && (
                  <img
                    src={p.tutor_photo}
                    alt={p.tutor_name}
                    style={{ width: 32, height: 32, borderRadius: "50%", marginRight: 8 }}
                  />
                )}
                {p.tutor_name}
              </td>
              <td>
                <span className={`badge bg-${p.status === "completed" ? "success" : "secondary"}`}>
                  {p.status}
                </span>
              </td>
              <td>{p.booking_reference}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <div>
          Page {meta.page} of {meta.pages}
        </div>
        <div>
          <button
            className="btn btn-outline-secondary btn-sm me-2"
            disabled={meta.page === 1}
            onClick={() => setMeta((prev) => ({ ...prev, page: prev.page - 1 }))}
          >
            Previous
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={meta.page === meta.pages}
            onClick={() => setMeta((prev) => ({ ...prev, page: prev.page + 1 }))}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
