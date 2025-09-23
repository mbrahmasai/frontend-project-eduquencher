import React from 'react';

type ReferralInfo = {
  display_name: string;
  email: string;
  referral_code: string;
  total_referrals: number;
  total_earned_credits: number;
  current_balance: number;
  referral_program_joined: string | number | Date;
  referral_active: boolean;
};

interface ReferralInfoCardProps {
  info: ReferralInfo | null;
}

const ReferralInfoCard: React.FC<ReferralInfoCardProps> = ({ info }) => {
  if (!info) return null;

  const {
    display_name,
    email,
    referral_code,
    total_referrals,
    total_earned_credits,
    current_balance,
    referral_program_joined,
    referral_active,
  } = info;

  return (
    <div className="card p-4 mb-4" style={{ maxWidth: 400 }}>
      {/* <h4 className="mb-3">Referral Info</h4> */}
      <div><strong>Name:</strong> {display_name}</div>
      <div><strong>Email:</strong> {email}</div>
      <div><strong>Referral Code:</strong> <span className="badge bg-primary">{referral_code}</span></div>
      <div><strong>Total Referrals:</strong> {total_referrals}</div>
      <div><strong>Total Earned Credits:</strong> {total_earned_credits}</div>
      <div><strong>Current Balance:</strong> {current_balance}</div>
      <div><strong>Joined:</strong> {new Date(referral_program_joined).toLocaleDateString()}</div>
      <div>
        <strong>Status:</strong>
        {referral_active ? (
          <span className="badge bg-success ms-2">Active</span>
        ) : (
          <span className="badge bg-secondary ms-2">Inactive</span>
        )}
      </div>
    </div>
  );
};

export default ReferralInfoCard;