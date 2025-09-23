import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { apiService } from '../../../services/api/api.service';
import UnifiedStripePayment, { PaymentConfig } from './UnifiedStripePayment';

interface YoodliPaymentProps {
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const YoodliPayment: React.FC<YoodliPaymentProps> = ({ show, onClose, onSuccess }) => {
  const { idToken } = useAuth();

  const paymentConfig: PaymentConfig = {
    title: 'Yoodli AI Communication Coach',
    description: 'One-time lifetime access',
    amount: 12,
    currency: 'USD',
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    
    onCalculateCost: async () => {
      return await apiService.calculateYoodliCost({
        subscription_type: 'yoodli_ai',
        payment_method: 'stripe'
      }, idToken || '');
    },
    
    onCreatePaymentIntent: async () => {
      return await apiService.createYoodliPaymentIntent({
        subscription_type: 'yoodli_ai',
        payment_method: 'stripe'
      }, idToken || '');
    },
    
    onConfirmPayment: async (paymentIntentId: string) => {
      return await apiService.confirmYoodliPayment({
        stripe_payment_intent_id: paymentIntentId
      }, idToken || '');
    }
  };

  return (
    <UnifiedStripePayment
      show={show}
      config={paymentConfig}
      onClose={onClose}
      onSuccess={onSuccess}
    />
  );
};

export default YoodliPayment;