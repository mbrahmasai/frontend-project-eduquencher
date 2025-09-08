import React from 'react'
import PaymentHistory from '../../Payments/Paymenthistory';

const Transactions = () => {
  return (
    <div>
      <h2>My Transactions</h2>
      {/* Transaction details will be displayed here */}
      <PaymentHistory />
    </div>
  );
};

export default Transactions;
