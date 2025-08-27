import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../../services/api/api.service';
import ServiceCard from './components/ServiceCard';
import ServiceModal from './components/ServiceModal';
import { 
  ProfessionalService, 
  UserProfile, 
  ProfessionalServicesResponse, 
  ApiProfessionalService,
  MyServicesResponse 
} from './types/professional.types';
import { all_routes } from '../router/all_routes';

const ProfessionalDashboard: React.FC = () => {
  const { user, idToken } = useAuth();
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [services, setServices] = useState<ProfessionalService[]>([]);
  const [myServices, setMyServices] = useState<MyServicesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ProfessionalService | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch user profile and professional services in parallel
      const [profileResponse, servicesResponse] = await Promise.all([
        apiService.getProfile(idToken || ''),
        apiService.getProfessionalServices(idToken || '')
      ]);

      setUserProfile(profileResponse.data);
      
      // Transform API services to UI format
      const transformedServices = transformApiServicesToUI(servicesResponse);
      setServices(transformedServices);

      // If user has professional subscription, also fetch my services
      if (servicesResponse.data.professional_subscription.active) {
        const myServicesResponse = await apiService.getMyProfessionalServices(idToken || '');
        setMyServices(myServicesResponse);
      }

    } catch (err) {
      setError('Failed to load professional services data');
      console.error('Error fetching professional services:', err);
    } finally {
      setLoading(false);
    }
  };

  const transformApiServicesToUI = (response: ProfessionalServicesResponse): ProfessionalService[] => {
    const servicesData = response.data.services;
    const transformedServices: ProfessionalService[] = [];

    // Transform each service from API format to UI format
    Object.entries(servicesData).forEach(([serviceKey, serviceData]) => {
      let service: ProfessionalService;

      switch (serviceKey) {
        case 'yoodli_ai':
          service = {
            id: 'ai-communication-coach',
            title: 'AI Powered Communication Coach',
            description: serviceData.description,
            icon: '🤖',
            features_left: [
              'Unlimited practice tools',
              'Real-time speech feedback',
              'Personalized coaching',
              'Progress tracking'
            ],
            features_right: [
              'Speak with confidence in professional and casual settings',
              'Master storytelling, persuasion, and active listening',
              'Reduce anxiety and improve clarity in high-stakes conversations',
              'Build habits that make you a more effective communicator'
            ],
            redirectUrl: serviceData.url,
            category: 'AI Tools',
            price: serviceData.price,
            currency: serviceData.currency,
            billing_type: serviceData.billing_type,
            active: serviceData.active,
            requires_additional_payment: serviceData.requires_additional_payment,
            summary: [
              'Let’s get started! Your journey to confident communication begins now.',
              'Head to your dashboard, choose a scenario, and start practicing with your AI coach today.',
              'Signup with monthly subscription to unlock unlimited access and you will get access to the tool within 24hrs.'
            ]
          };
          break;

        case 'talentlms':
          service = {
            id: 'professional-courses',
            title: 'Professional Courses',
            description: serviceData.description,
            icon: '🎓',
            features: [
              '<strong>Interactive Lessons:</strong> Videos, quizzes, and activities that keep you engaged.',
              '<strong>AI-Powered Learning:</strong> Personalized content that adapts to your progress and goals.',
              '<strong>Learning Paths:</strong> Follow structured journeys that guide you step-by-step toward mastery.',
              '<strong>Job Path Finder:</strong> See how you fit your ideal role and find ways to improve your skills.',
              '<strong>Gamification:</strong> Earn points, badges, and climb leaderboards as you learn.',
              '<strong>Progress Tracking:</strong> See how far you’ve come and what’s next on your path.',
              '<strong>Certificates:</strong> Get recognized for your achievements with official course certificates.'
            ],
            redirectUrl: serviceData.url,
            category: 'Education',
            price: serviceData.price,
            currency: serviceData.currency,
            billing_type: serviceData.billing_type,
            active: serviceData.active,
            requires_additional_payment: serviceData.requires_additional_payment,
            included_in_professional: serviceData.included_in_professional,
            summary: [
              'Ready to dive in? Visit your dashboard to begin.',
              'Send an email to trainings@eduquencher.com to unlock full access.',
              'Access to the tool will be granted within 24 hours.'
              
            ]
          };
          break;

        default:
          service = {
            id: serviceKey,
            title: serviceData.name,
            description: serviceData.description,
            icon: '⚡',
            features: ['Professional service features'],
            redirectUrl: serviceData.url,
            category: 'Other',
            price: serviceData.price,
            currency: serviceData.currency,
            billing_type: serviceData.billing_type,
            active: serviceData.active,
            requires_additional_payment: serviceData.requires_additional_payment,
            summary: [
              'Let’s get started! Head to your dashboard.',
              'Drop an email to trainings@eduquencher.com to unlock full access.',
              'you will get access to the tool within 24hrs.'
            ]
          };
      }

      transformedServices.push(service);
    });

    // Add Microsoft Learn as a static service (always free)
    transformedServices.push({
      id: 'microsoft-learn',
      title: 'Microsoft Course and Learning Paths',
      description: 'Free learning paths, interactive content, and certifications from Microsoft',
      icon: '📚',
      features: [
        'Free learning paths',
        'Interactive, self-paced content',
        'Skills for every level',
        'Fundamentals, intermediate, and advanced courses',
        'Certifications and badges',
        'Validate expertise and advance careers'
      ],
      redirectUrl: all_routes.microsoftCourses,
      category: 'Learning Platforms',
      price: 0,
      currency: 'USD',
      billing_type: 'included',
      active: true,
      requires_additional_payment: false
    });

    // Add Career Builder as a static service (included with professional)
    transformedServices.push({
      id: 'career-builder',
      title: 'Career Builder',
      description: 'Build your professional resume and connect with career coaches',
      icon: '💼',
      features: [
        'Resume builder with professional templates',
        'ATS-optimized formatting',
        'Industry-specific examples',
        'Professional profile creation',
        'Live career coaching sessions',
        'Portfolio development support',
        'Interview preparation',
        'Networking guidance'
      ],
      redirectUrl: '/professional/career-builder',
      category: 'Career Development',
      price: 0,
      currency: 'USD',
      billing_type: 'included',
      active: true,
      requires_additional_payment: false,
      summary: [
              'Send an email to trainings@eduquencher.com to schedule personalized one on one session with coach.'
            ]
    });

    return transformedServices;
  };

  const handleServiceClick = (service: ProfessionalService) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedService(null);
  };

  const handleServiceAction = async (service: ProfessionalService) => {
    if (service.billing_type === 'included' && service.active) {
      // Service is included and active - redirect to service
      if (service.redirectUrl.startsWith('http')) {
        window.open(service.redirectUrl, '_blank');
      } else {
        navigate(service.redirectUrl);
      }
    } else if (service.billing_type === 'one_time' && !service.active) {
      // Service requires payment
      if (service.id === 'ai-communication-coach') {
        // Navigate to dedicated Yoodli payment page
        navigate('/professional/yoodli-ai/payment');
      } else {
        // Use generic payment for other services
        try {
          const paymentResponse = await apiService.createServicePayment({
            service_type: service.id,
            amount: service.price || 0,
            currency: service.currency || 'USD'
          }, idToken || '');

          if (paymentResponse.success && paymentResponse.data.payment_url) {
            window.location.href = paymentResponse.data.payment_url;
          }
        } catch (err) {
          console.error('Error creating service payment:', err);
          alert('Failed to initiate payment. Please try again.');
        }
      }
    }
    handleCloseModal();
  };

  // Check if user has professional subscription from API response
  const hasProfessionalSubscription = userProfile?.subscription_plans?.some(
    plan => plan.name === 'Professional' && plan.is_active
  );

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (!hasProfessionalSubscription) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="card border-warning">
              <div className="card-body text-center py-5">
                <div className="mb-4">
                  <i className="fas fa-lock fa-3x text-warning"></i>
                </div>
                <h3 className="card-title">Professional Subscription Required</h3>
                <p className="card-text text-muted">
                  You need an active Professional subscription to access these services.
                </p>
                <a href="/pages/pricing-plan" className="btn btn-warning">
                  Upgrade to Professional
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card bg-gradient-primary text-white">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h2 className="card-title mb-2">
                    Welcome to Professional Services
                  </h2>
                  <p className="card-text mb-0">
                    Access exclusive tools and resources to accelerate your career growth
                  </p>
                </div>
                <div className="col-md-4 text-end">
                  <div className="badge bg-secondary fm-6 px-3 py-2">
                    Subscription: Active
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="row">
        <div className="col-12">
          <h4 className="mb-4">Available Services</h4>
        </div>
        {services.map((service) => (
          <div key={service.id} className="col-xl-3 col-lg-4 col-md-6 mb-4">
            <ServiceCard 
              service={service} 
              onClick={() => handleServiceClick(service)} 
            />
          </div>
        ))}
      </div>

      {/* Service Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          show={showModal}
          onClose={handleCloseModal}
          onAction={handleServiceAction}
        />
      )}
    </div>
  );
};

export default ProfessionalDashboard;
