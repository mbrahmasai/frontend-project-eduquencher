// Mock payment handlers
import { delay } from '../data/common/delay.utils';
import { generateMockResponse } from '../data/common/response.utils';

export const paymentHandlers = [
  // Get payment methods
  {
    method: 'GET',
    path: '/payments/methods',
    handler: async (req: any) => {
      await delay(600);
      
      const paymentMethods = [
        {
          id: 'card-1',
          type: 'card',
          brand: 'visa',
          last4: '4242',
          expiryMonth: 12,
          expiryYear: 2025,
          isDefault: true,
        },
        {
          id: 'card-2',
          type: 'card',
          brand: 'mastercard',
          last4: '5555',
          expiryMonth: 8,
          expiryYear: 2026,
          isDefault: false,
        },
        {
          id: 'paypal-1',
          type: 'paypal',
          email: 'user@example.com',
          isDefault: false,
        },
      ];
      
      return generateMockResponse({
        status: 200,
        data: paymentMethods,
        message: 'Payment methods retrieved successfully'
      });
    }
  },

  // Process payment
  {
    method: 'POST',
    path: '/payments/process',
    handler: async (req: any) => {
      await delay(3000); // Simulate payment processing time
      const { amount, currency, paymentMethodId, courseId } = req.body;
      
      // Simulate payment success/failure (95% success rate)
      const isSuccess = Math.random() > 0.05;
      
      if (isSuccess) {
        const payment = {
          id: 'payment-' + Date.now(),
          amount,
          currency,
          status: 'succeeded',
          courseId,
          paymentMethodId,
          receiptUrl: `https://receipts.dreamslms.com/payment-${Date.now()}.pdf`,
          createdAt: new Date().toISOString(),
        };
        
        return generateMockResponse({
          status: 200,
          data: payment,
          message: 'Payment processed successfully'
        });
      } else {
        return generateMockResponse({
          status: 400,
          error: {
            code: 'PAYMENT_FAILED',
            message: 'Payment was declined by your bank',
            details: {
              declineCode: 'card_declined',
            },
          }
        });
      }
    }
  },

  // Get payment history
  {
    method: 'GET',
    path: '/payments/history',
    handler: async (req: any) => {
      await delay(800);
      const { page = 1, limit = 10 } = req.query || {};
      
      const payments = [
        {
          id: 'payment-1',
          amount: 99.99,
          currency: 'USD',
          status: 'succeeded',
          courseTitle: 'Complete React.js Developer Course',
          paymentMethod: '**** 4242',
          receiptUrl: 'https://receipts.dreamslms.com/payment-1.pdf',
          createdAt: '2024-01-20T10:00:00Z',
        },
        {
          id: 'payment-2',
          amount: 79.99,
          currency: 'USD',
          status: 'succeeded',
          courseTitle: 'Python for Data Science',
          paymentMethod: '**** 5555',
          receiptUrl: 'https://receipts.dreamslms.com/payment-2.pdf',
          createdAt: '2024-01-15T14:30:00Z',
        },
        {
          id: 'payment-3',
          amount: 119.99,
          currency: 'USD',
          status: 'failed',
          courseTitle: 'Node.js Backend Development',
          paymentMethod: '**** 4242',
          failureReason: 'Insufficient funds',
          createdAt: '2024-01-10T09:15:00Z',
        },
      ];
      
      const startIndex = (parseInt(page) - 1) * parseInt(limit);
      const endIndex = startIndex + parseInt(limit);
      const paginatedPayments = payments.slice(startIndex, endIndex);
      
      return generateMockResponse({
        status: 200,
        data: {
          payments: paginatedPayments,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: payments.length,
            totalPages: Math.ceil(payments.length / parseInt(limit)),
          },
        },
        message: 'Payment history retrieved successfully'
      });
    }
  },

  // Request refund
  {
    method: 'POST',
    path: '/payments/refund',
    handler: async (req: any) => {
      await delay(2000);
      const { paymentId, reason } = req.body;
      
      const refund = {
        id: 'refund-' + Date.now(),
        paymentId,
        amount: 99.99, // Mock amount
        currency: 'USD',
        reason,
        status: 'pending',
        estimatedRefundDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
      };
      
      return generateMockResponse({
        status: 201,
        data: refund,
        message: 'Refund request submitted successfully'
      });
    }
  },

  // Get invoices
  {
    method: 'GET',
    path: '/payments/invoices',
    handler: async (req: any) => {
      await delay(700);
      
      const invoices = [
        {
          id: 'invoice-1',
          number: 'INV-2024-001',
          amount: 99.99,
          currency: 'USD',
          status: 'paid',
          dueDate: '2024-01-20T00:00:00Z',
          paidAt: '2024-01-20T10:00:00Z',
          downloadUrl: 'https://invoices.dreamslms.com/invoice-1.pdf',
          items: [
            {
              description: 'Complete React.js Developer Course',
              amount: 99.99,
            },
          ],
        },
        {
          id: 'invoice-2',
          number: 'INV-2024-002',
          amount: 79.99,
          currency: 'USD',
          status: 'paid',
          dueDate: '2024-01-15T00:00:00Z',
          paidAt: '2024-01-15T14:30:00Z',
          downloadUrl: 'https://invoices.dreamslms.com/invoice-2.pdf',
          items: [
            {
              description: 'Python for Data Science',
              amount: 79.99,
            },
          ],
        },
      ];
      
      return generateMockResponse({
        status: 200,
        data: invoices,
        message: 'Invoices retrieved successfully'
      });
    }
  },

  // Get subscription info
  {
    method: 'GET',
    path: '/payments/subscription',
    handler: async (req: any) => {
      await delay(500);
      
      const subscription = {
        id: 'sub-1',
        plan: 'premium',
        status: 'active',
        currentPeriodStart: '2024-01-01T00:00:00Z',
        currentPeriodEnd: '2024-02-01T00:00:00Z',
        nextBillingDate: '2024-02-01T00:00:00Z',
        amount: 29.99,
        currency: 'USD',
        interval: 'month',
        features: [
          'Access to all courses',
          'Certificate of completion',
          'Priority support',
          'Offline downloads',
        ],
      };
      
      return generateMockResponse({
        status: 200,
        data: subscription,
        message: 'Subscription info retrieved successfully'
      });
    }
  },
];
