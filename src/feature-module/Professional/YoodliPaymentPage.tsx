import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api/api.service';
import { useNavigate } from 'react-router-dom';

// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY!);

interface PaymentFormProps {
  onSuccess: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { idToken } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentCost, setPaymentCost] = useState<number>(12);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [zipCode, setZipCode] = useState<string>('');
  const [country, setCountry] = useState<string>('US');

  useEffect(() => {
    calculateCostAndCreateIntent();
  }, []);

  const calculateCostAndCreateIntent = async () => {
    try {
      setLoading(true);
      setError(null);

      const costResponse = await apiService.calculateYoodliCost({
        subscription_type: 'yoodli_ai',
        payment_method: 'stripe'
      }, idToken || '');

      if (costResponse.success) {
        setPaymentCost(costResponse.data.total_amount || costResponse.data.amount);
      }

      const intentResponse = await apiService.createYoodliPaymentIntent({
        subscription_type: 'yoodli_ai',
        payment_method: 'stripe'
      }, idToken || '');

      if (intentResponse.success && intentResponse.data.client_secret) {
        setClientSecret(intentResponse.data.client_secret);
      } else {
        throw new Error('Failed to create payment intent');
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

    const cardNumberElement = elements.getElement(CardNumberElement);

    if (!cardNumberElement) {
      setError('Card element not found');
      setProcessingPayment(false);
      return;
    }

    try {
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardNumberElement,
            billing_details: {
              address: {
                postal_code: zipCode,
                country: country,
              },
            },
          },
        }
      );

      if (stripeError) {
        setError(stripeError.message || 'Payment failed');
        setProcessingPayment(false);
        return;
      }

      if (paymentIntent && paymentIntent.status === 'succeeded') {
        const confirmResponse = await apiService.confirmYoodliPayment({
          stripe_payment_intent_id: paymentIntent.id
        }, idToken || '');

        if (confirmResponse.success) {
          onSuccess();
        } else {
          throw new Error('Payment confirmation failed');
        }
      }

    } catch (err) {
      console.error('Payment error:', err);
      setError('Payment processing failed. Please try again.');
    } finally {
      setProcessingPayment(false);
    }
  };

  const elementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#32325d',
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSmoothing: 'antialiased',
        '::placeholder': {
          color: '#aab7c4',
        },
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

  if (loading && !clientSecret) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Setting up payment...</span>
        </div>
        <p className="text-muted">Setting up your payment...</p>
      </div>
    );
  }

  return (
    <div className="payment-form">
      {/* Card Payment Section */}
      <div className="mb-4">
        <h6 className="mb-3 fw-bold">
          <i className="fas fa-credit-card me-2 text-primary"></i>
          Choose Payment Method
        </h6>
        
        {/* Card Payment Option */}
        <div className="card border">
          <div className="card-body p-3">
            <div className="d-flex align-items-center mb-3">
              <i className="fas fa-credit-card fa-lg text-primary me-3"></i>
              <div className="flex-grow-1">
                <div className="fw-medium">Credit or Debit Card</div>
                <small className="text-muted">Visa, Mastercard, American Express</small>
              </div>
            </div>
            
            {/* Card Information Form */}
            <div className="mb-3">
              <label className="form-label small fw-medium text-muted">Card Information</label>
              
              {/* Card Number */}
              <div className="mb-3">
                <div className="position-relative">
                  <div className="border rounded p-3 d-flex align-items-center" style={{ backgroundColor: '#fafbfc' }}>
                    <div className="flex-grow-1">
                      <CardNumberElement 
                        options={{
                          ...elementOptions,
                          placeholder: 'Card number'
                        }} 
                      />
                    </div>
                    <div className="ms-2 d-flex gap-1">
                      <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjE2IiByeD0iMiIgZmlsbD0iIzAwNTFBNSIvPgo8cGF0aCBkPSJNMTEuMDQgMTEuOTZWMTQuNzJIMTAuOTJWOS4zMkgxMS4wNFYxMS45NloiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xNS45NiA5LjMySDEzLjQ0VjE0LjcySDEzLjU2VjEwLjA4SDE1Ljk2VjkuMzJaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K" alt="Visa" style={{ height: '16px' }} />
                      <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjE2IiByeD0iMiIgZmlsbD0iI0VCMDAxQiIvPgo8Y2lyY2xlIGN4PSI5IiBjeT0iOCIgcj0iNiIgZmlsbD0iI0ZGNUYwMCIvPgo8Y2lyY2xlIGN4PSIxNSIgY3k9IjgiIHI9IjYiIGZpbGw9IiNGRkY1RjAiLz4KPC9zdmc+Cg==" alt="Mastercard" style={{ height: '16px' }} />
                      <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjE2IiByeD0iMiIgZmlsbD0iIzAwNjFBNCIvPgo8cGF0aCBkPSJNOC41IDYuNUg5LjVMNy41IDEySDYuNUw4LjUgNi41WiIgZmlsbD0id2hpdGUiLz4KPHA+dGggZD0iTTEzLjUgNi41SDE0LjVMMTIuNSAxMkgxMS41TDEzLjUgNi41WiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+Cg==" alt="American Express" style={{ height: '16px' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Expiration and CVC Row */}
              <div className="row g-2 mb-3">
                <div className="col-6">
                  <div className="border rounded p-3" style={{ backgroundColor: '#fafbfc' }}>
                    <CardExpiryElement 
                      options={{
                        ...elementOptions,
                        placeholder: 'Expiration'
                      }} 
                    />
                  </div>
                </div>
                <div className="col-6">
                  <div className="border rounded p-3" style={{ backgroundColor: '#fafbfc' }}>
                    <CardCvcElement 
                      options={{
                        ...elementOptions,
                        placeholder: 'CVC'
                      }} 
                    />
                  </div>
                </div>
              </div>

              {/* Country and ZIP Row */}
              <div className="row g-2">
                <div className="col-6">
                  <select 
                    className="form-select border p-3" 
                    style={{ backgroundColor: '#fafbfc' }}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="IT">Italy</option>
                    <option value="ES">Spain</option>
                    <option value="NL">Netherlands</option>
                    <option value="SE">Sweden</option>
                    <option value="NO">Norway</option>
                    <option value="DK">Denmark</option>
                    <option value="FI">Finland</option>
                    <option value="CH">Switzerland</option>
                    <option value="AT">Austria</option>
                    <option value="BE">Belgium</option>
                    <option value="IE">Ireland</option>
                    <option value="PT">Portugal</option>
                    <option value="LU">Luxembourg</option>
                    <option value="JP">Japan</option>
                    <option value="SG">Singapore</option>
                    <option value="HK">Hong Kong</option>
                    <option value="NZ">New Zealand</option>
                  </select>
                </div>
                <div className="col-6">
                  <input 
                    type="text" 
                    className="form-control border p-3" 
                    style={{ backgroundColor: '#fafbfc' }}
                    placeholder="ZIP"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                  />
                </div>
              </div>
            </div>
            
            <div className="d-flex align-items-center text-muted small">
              <i className="fas fa-shield-alt me-2 text-success"></i>
              <span>Your payment information is encrypted and secure</span>
            </div>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-3">
          <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
            <i className="fas fa-exclamation-triangle me-2"></i>
            <div className="small">
              <strong>Payment Error:</strong> {error}
            </div>
          </div>
        </div>
      )}

      {/* Submit Button */}
      <form onSubmit={handleSubmit}>
        <button 
          type="submit" 
          className="btn btn-primary btn-lg w-100"
          disabled={!stripe || processingPayment}
          style={{ minHeight: '50px' }}
        >
          {processingPayment ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              Processing Payment...
            </>
          ) : (
            <>
              <i className="fas fa-lock me-2"></i>
              Complete Purchase - ${paymentCost}
            </>
          )}
        </button>
      </form>
    </div>
  );
};

const YoodliPaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      navigate('/professional/dashboard');
    }, 3000);
  };

  const handleGoBack = () => {
    navigate('/professional/dashboard');
  };

  if (paymentSuccess) {
    return (
      <div className="container-fluid">
        <div className="row justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
          <div className="col-md-6 text-center">
            <div className="card border-0 shadow-lg">
              <div className="card-body py-5">
                <div className="mb-4">
                  <i className="fas fa-check-circle text-success" style={{ fontSize: '4rem' }}></i>
                </div>
                <h2 className="text-success mb-3">Payment Successful!</h2>
                <p className="text-muted mb-4">
                  You now have lifetime access to Yoodli AI Communication Coach. 
                  Redirecting you to your dashboard...
                </p>
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid" style={{ backgroundColor: '#f8f9fc', minHeight: '100vh' }}>
      {/* Compact Header */}
      <div className="row">
        <div className="col-12">
          <div 
            className="text-white position-relative overflow-hidden" 
            style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '2rem 0'
            }}
          >
            <div className="container">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <div className="d-flex align-items-center mb-2">
                    <button 
                      className="btn btn-outline-light me-3"
                      onClick={handleGoBack}
                    >
                      <i className="fas fa-arrow-left me-2"></i>
                      Back to Dashboard
                    </button>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="bg-white rounded-circle p-2 me-3" style={{ width: '60px', height: '60px' }}>
                      <div className="d-flex align-items-center justify-content-center h-100">
                        <span style={{ fontSize: '2rem' }}>🤖</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-1 fw-bold">Yoodli AI Communication Coach</h3>
                      <p className="mb-0 opacity-90">One-time lifetime access</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 text-end">
                  <div className="bg-white text-dark rounded-3 p-3 d-inline-block">
                    <div className="text-muted small">Total Amount</div>
                    <div className="h2 mb-0 fw-bold text-primary">$12.00</div>
                    <div className="text-muted small">USD</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Main Content */}
      <div className="container my-4">
        <div className="row justify-content-center">
          {/* Single Column Layout for Compact Design */}
          <div className="col-lg-8">
            <div className="row">
              {/* Security Info - Compact */}
              <div className="col-md-4 mb-3">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-3 text-center">
                    <i className="fas fa-shield-alt text-success fa-2x mb-2"></i>
                    <h6 className="fw-bold mb-1">Security & Terms</h6>
                    <div className="small text-muted">
                      <div className="mb-1">✓ SSL Encrypted</div>
                      <div className="mb-1">✓ Powered by Stripe</div>
                      <div className="mb-1">✓ PCI Compliant</div>
                      <div>✓ 30-day money-back</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Form */}
              <div className="col-md-8">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4">
                   
                    <Elements stripe={stripePromise}>
                      <PaymentForm onSuccess={handlePaymentSuccess} />
                    </Elements>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Terms Footer */}
            <div className="row mt-3">
              <div className="col-12">
                <div className="bg-light rounded p-3">
                  <div className="small text-muted text-center">
                    <i className="fas fa-info-circle me-1"></i>
                    By completing this purchase, you agree to our 
                    <a href="/pages/terms-condition" className="text-primary ms-1">Terms of Service</a> and 
                    <a href="/pages/privacy-policy" className="text-primary ms-1">Privacy Policy</a>. 
                    Need help? Contact <a href="mailto:support@eduquencher.com" className="text-primary">support@eduquencher.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YoodliPaymentPage;