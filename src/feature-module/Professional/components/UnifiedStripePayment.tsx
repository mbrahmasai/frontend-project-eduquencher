import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';

// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

export interface PaymentConfig {
  title: string;
  description: string;
  amount: number;
  currency: string;
  icon?: string;
  gradient?: string;
  onCalculateCost?: () => Promise<{ success: boolean; data: { amount: number; total_amount?: number } }>;
  onCreatePaymentIntent?: () => Promise<{ success: boolean; data: { client_secret: string } }>;
  onConfirmPayment?: (paymentIntentId: string) => Promise<{ success: boolean }>;
}

interface UnifiedStripePaymentProps {
  show: boolean;
  config: PaymentConfig;
  onClose: () => void;
  onSuccess: () => void;
}

interface PaymentFormProps {
  config: PaymentConfig;
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentMethod = 'card' | 'amazon_pay' | 'apple_pay' | 'google_pay';

const PaymentForm: React.FC<PaymentFormProps> = ({ config, onClose, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentCost, setPaymentCost] = useState<number>(config.amount);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('card');
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    if (config.onCalculateCost && config.onCreatePaymentIntent) {
      calculateCostAndCreateIntent();
    } else {
      setPaymentCost(config.amount);
      setLoading(false);
    }
  }, []);

  const calculateCostAndCreateIntent = async () => {
    try {
      setLoading(true);
      setError(null);

      // Step 1: Calculate cost (if provided)
      if (config.onCalculateCost) {
        const costResponse = await config.onCalculateCost();
        if (costResponse.success) {
          setPaymentCost(costResponse.data.total_amount || costResponse.data.amount);
        }
      }

      // Step 2: Create payment intent (if provided)
      if (config.onCreatePaymentIntent) {
        const intentResponse = await config.onCreatePaymentIntent();
        if (intentResponse.success && intentResponse.data.client_secret) {
          setClientSecret(intentResponse.data.client_secret);
        } else {
          throw new Error('Failed to create payment intent');
        }
      }

    } catch (err) {
      console.error('Error setting up payment:', err);
      setError('Failed to setup payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      return;
    }

    setProcessingPayment(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setError('Card element not found');
      setProcessingPayment(false);
      return;
    }

    try {
      // Confirm payment with Stripe
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
          },
        }
      );

      if (stripeError) {
        setError(stripeError.message || 'Payment failed');
        setProcessingPayment(false);
        return;
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Step 3: Confirm payment with backend (if provided)
        if (config.onConfirmPayment) {
          const confirmResponse = await config.onConfirmPayment(paymentIntent.id);
          if (confirmResponse.success) {
            onSuccess();
          } else {
            throw new Error('Payment confirmation failed');
          }
        } else {
          onSuccess();
        }
      }

    } catch (err) {
      console.error('Payment error:', err);
      setError('Payment processing failed. Please try again.');
    } finally {
      setProcessingPayment(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#32325d',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSmoothing: 'antialiased',
        '::placeholder': {
          color: '#aab7c4',
        },
        padding: '12px',
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a',
      },
      complete: {
        color: '#4caf50',
      },
    },
  };

  const paymentMethods = [
    {
      id: 'card' as PaymentMethod,
      name: 'Credit or Debit Card',
      icon: 'fas fa-credit-card',
      description: 'Visa, Mastercard, American Express',
      available: true
    },
    {
      id: 'amazon_pay' as PaymentMethod,
      name: 'Amazon Pay',
      icon: 'fab fa-amazon-pay',
      description: 'Pay with your Amazon account',
      available: false,
      comingSoon: true
    },
    {
      id: 'apple_pay' as PaymentMethod,
      name: 'Apple Pay',
      icon: 'fab fa-apple-pay',
      description: 'Touch ID or Face ID',
      available: false,
      comingSoon: true
    },
    {
      id: 'google_pay' as PaymentMethod,
      name: 'Google Pay',
      icon: 'fab fa-google-pay',
      description: 'Pay with Google',
      available: false,
      comingSoon: true
    }
  ];

  if (loading && !clientSecret && config.onCreatePaymentIntent) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Setting up payment...</span>
        </div>
        <h5>Setting up your payment...</h5>
        <p className="text-muted">Please wait while we prepare your secure payment</p>
      </div>
    );
  }

  return (
    <div className="payment-interface">
      {/* Service Summary */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0" style={{ backgroundColor: '#f8f9fc' }}>
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="me-3">
                    <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" 
                         style={{ width: '50px', height: '50px' }}>
                      <span style={{ fontSize: '1.5rem' }}>{config.icon || '💳'}</span>
                    </div>
                  </div>
                  <div>
                    <h6 className="mb-1 fw-bold">{config.title}</h6>
                    <p className="mb-0 text-muted small">{config.description}</p>
                  </div>
                </div>
                <div className="text-end">
                  <h4 className="mb-0 fw-bold text-primary">${paymentCost}</h4>
                  <small className="text-muted">{config.currency}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods Accordion */}
      <div className="row mb-4">
        <div className="col-12">
          <h6 className="mb-3 fw-bold">
            <i className="fas fa-lock me-2 text-success"></i>
            Choose Payment Method
          </h6>
          
          <div className="accordion" id="paymentMethodsAccordion">
            {paymentMethods.map((method, index) => (
              <div key={method.id} className="accordion-item border rounded mb-2">
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${selectedPaymentMethod !== method.id ? 'collapsed' : ''} ${!method.available ? 'disabled' : ''}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#payment-${method.id}`}
                    aria-expanded={selectedPaymentMethod === method.id}
                    aria-controls={`payment-${method.id}`}
                    onClick={() => method.available && setSelectedPaymentMethod(method.id)}
                    disabled={!method.available}
                    style={{ 
                      backgroundColor: selectedPaymentMethod === method.id ? '#e3f2fd' : 'transparent',
                      border: 'none'
                    }}
                  >
                    <div className="d-flex align-items-center w-100">
                      <div className="me-3">
                        <i className={`${method.icon} fa-lg`} 
                           style={{ color: selectedPaymentMethod === method.id ? '#1976d2' : '#6c757d' }}></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center">
                          <span className="fw-medium">{method.name}</span>
                          {method.comingSoon && (
                            <span className="badge bg-warning text-dark ms-2 small">Coming Soon</span>
                          )}
                        </div>
                        <small className="text-muted d-block">{method.description}</small>
                      </div>
                      {method.available && (
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            checked={selectedPaymentMethod === method.id}
                            onChange={() => setSelectedPaymentMethod(method.id)}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                </h2>
                <div
                  id={`payment-${method.id}`}
                  className={`accordion-collapse collapse ${selectedPaymentMethod === method.id ? 'show' : ''}`}
                  data-bs-parent="#paymentMethodsAccordion"
                >
                  <div className="accordion-body pt-2">
                    {method.id === 'card' && method.available && (
                      <div>
                        <div className="row">
                          <div className="col-12 mb-3">
                            <label className="form-label small fw-medium text-muted">
                              Card Information
                            </label>
                            <div className="border rounded p-3" style={{ backgroundColor: '#fafbfc' }}>
                              <CardElement options={cardElementOptions} />
                            </div>
                          </div>
                        </div>
                        
                        <div className="row">
                          <div className="col-12">
                            <div className="d-flex align-items-center text-muted small">
                              <i className="fas fa-shield-alt me-2 text-success"></i>
                              <span>Your payment information is encrypted and secure</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {!method.available && (
                      <div className="text-center py-3">
                        <i className="fas fa-clock text-warning fa-2x mb-2"></i>
                        <p className="mb-0 text-muted">This payment method will be available soon!</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="alert alert-danger d-flex align-items-center" role="alert">
              <i className="fas fa-exclamation-triangle me-2"></i>
              <div>
                <strong>Payment Error:</strong> {error}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Notice */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="bg-light rounded p-3">
            <div className="row">
              <div className="col-md-4 text-center mb-2 mb-md-0">
                <i className="fas fa-lock text-success fa-lg mb-1"></i>
                <div className="small text-muted">SSL Encrypted</div>
              </div>
              <div className="col-md-4 text-center mb-2 mb-md-0">
                <i className="fab fa-stripe text-primary fa-lg mb-1"></i>
                <div className="small text-muted">Powered by Stripe</div>
              </div>
              <div className="col-md-4 text-center">
                <i className="fas fa-shield-alt text-info fa-lg mb-1"></i>
                <div className="small text-muted">PCI Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <button 
                type="button" 
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={processingPayment}
              >
                <i className="fas fa-times me-2"></i>
                Cancel
              </button>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-lg px-4"
                disabled={!stripe || processingPayment || selectedPaymentMethod !== 'card'}
                style={{ minWidth: '180px' }}
              >
                {processingPayment ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-lock me-2"></i>
                    Pay ${paymentCost}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

const UnifiedStripePayment: React.FC<UnifiedStripePaymentProps> = ({ show, config, onClose, onSuccess }) => {
  if (!show) return null;

  const gradient = config.gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';

  return (
    <>
      {/* Modal Backdrop */}
      <div 
        className="modal-backdrop fade show" 
        onClick={onClose}
        style={{ zIndex: 1040 }}
      ></div>
      
      {/* Modal */}
      <div 
        className="modal fade show d-block" 
        tabIndex={-1} 
        style={{ zIndex: 1050 }}
        role="dialog"
        aria-labelledby="unifiedPaymentModalTitle"
        aria-hidden="false"
      >
        <div className="modal-dialog modal-xl modal-dialog-centered">
          <div className="modal-content" style={{ border: 'none', borderRadius: '16px', overflow: 'hidden' }}>
            {/* Modal Header */}
            <div className="modal-header text-white position-relative" 
                 style={{ 
                   background: gradient,
                   border: 'none',
                   padding: '2rem 2rem 1rem 2rem'
                 }}>
              <div className="d-flex align-items-center">
                <div className="bg-white rounded-circle p-2 me-3" style={{ width: '60px', height: '60px' }}>
                  <div className="d-flex align-items-center justify-content-center h-100">
                    <span style={{ fontSize: '1.8rem' }}>{config.icon || '💳'}</span>
                  </div>
                </div>
                <div>
                  <h3 className="modal-title mb-1 fw-bold" id="unifiedPaymentModalTitle">
                    Complete Your Purchase
                  </h3>
                  <p className="mb-0 opacity-90">Secure payment powered by Stripe</p>
                </div>
              </div>
              <button 
                type="button" 
                className="btn-close btn-close-white position-absolute" 
                onClick={onClose}
                aria-label="Close"
                style={{ top: '1.5rem', right: '1.5rem' }}
              ></button>
              
              {/* Decorative elements */}
              <div className="position-absolute" 
                   style={{ 
                     top: '-20px', 
                     right: '20%', 
                     width: '100px', 
                     height: '100px', 
                     background: 'rgba(255,255,255,0.1)', 
                     borderRadius: '50%' 
                   }}></div>
              <div className="position-absolute" 
                   style={{ 
                     bottom: '-30px', 
                     left: '15%', 
                     width: '60px', 
                     height: '60px', 
                     background: 'rgba(255,255,255,0.08)', 
                     borderRadius: '50%' 
                   }}></div>
            </div>
            
            {/* Modal Body */}
            <div className="modal-body p-0">
              <div style={{ padding: '2rem', backgroundColor: '#fafbfc' }}>
                <Elements stripe={stripePromise}>
                  <PaymentForm config={config} onClose={onClose} onSuccess={onSuccess} />
                </Elements>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UnifiedStripePayment;
