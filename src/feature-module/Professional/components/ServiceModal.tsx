import React from 'react';
import { ProfessionalService } from '../types/professional.types';
import { all_routes } from '../../router/all_routes';
import { useNavigate } from 'react-router';

interface ServiceModalProps {
  service: ProfessionalService;
  show: boolean;
  onClose: () => void;
  onAction: (service: ProfessionalService) => void;
}

const ServiceModal: React.FC<ServiceModalProps> = ({ service, show, onClose, onAction }) => {
  const navigate = useNavigate();
  if (!show) return null;
  const summaryClasses = ["text-dark", "text-secondary", "text-success"];
 const handleSendMail = () => {
    window.open('https://outlook.office.com/mail/deeplink/compose?to=trainings@eduquencher.com&subject=' +
      encodeURIComponent('Access Request for ' + service.title) +
      '&body=' +
      encodeURIComponent('Hi,\n\nI would like to access the service: ' + service.title + '.'),
      '_blank'
    );
  };
 
  const getActionButton = () => {
    if (service.billing_type === 'nothing' && service.id === 'career-builder' && service.active) {
      return (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleSendMail}
        >
          <i className="fas fa-external-link-alt me-2"></i>
          Request Access
        </button>
      );
    } else if (service.billing_type === 'one_time' && !service.active) {
      return (
        <button
          type="button"
          className="btn btn-success"
          onClick={() => onAction(service)}
        >
          <i className="fas fa-credit-card me-2"></i>
          Pay ${service.price} to Access
        </button>
      );
    } else if (service.id === 'microsoft-learn' && service.active) {
      return (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate(all_routes.microsoftCourses)}
        >
          <i className="fas fa-external-link-alt me-2"></i>
          Explore Microsoft Learn
        </button>
      );
    } else if (service.id === 'professional-courses' && service.active) {
      return (
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate(all_routes.talentlmscourses)}
        >
          <i className="fas fa-external-link-alt me-2"></i>
          Explore Professional courses
        </button>
      );
    } else {
      return (
        <button
          type="button"
          className="btn btn-secondary"
          disabled
        >
          <i className="fas fa-lock me-2"></i>
          Service Unavailable
        </button>
      );
    }
  };

  const getServiceStatus = () => {
    if (service.billing_type === 'included' && service.active) {
      return (
        <div className="btn btn-secondary" role="alert">
          <i className="fas fa-check-circle me-2"></i>
          <strong>Included with Professional:</strong> This service is included in your subscription at no additional cost.
        </div>
      );
    } else if (service.billing_type === 'one_time' && !service.active) {
      return (
        <div className="btn btn-primary" role="alert">
          <i className="fas fa-credit-card me-2"></i>
          <strong>Monthly Payment Required:</strong> This service requires a ${service.price} {service.currency} payment to activate.
        </div>
      );
    } else if (service.billing_type === 'nothing' && service.active) {
      return (
        null
      );
    } else {
      return (
        <div className="alert alert-info" role="alert">
          <i className="fas fa-info-circle me-2"></i>
          <strong>Service Information:</strong> Contact support for access details.
        </div>
      );
    }
  };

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
        aria-labelledby="serviceModalTitle"
        aria-hidden="false"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header bg-primary text-white">
              <div className="d-flex align-items-center">
                <span className="me-3" style={{ fontSize: '2rem' }}>{service.icon}</span>
                <div>
                  <h4 className="modal-title mb-0 text-white" id="serviceModalTitle">
                    {service.title}
                  </h4>
                  <small className="opacity-75">{service.category}</small>
                </div>
              </div>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                onClick={onClose}
                aria-label="Close"
              ></button>
            </div>
            
            {/* Modal Body */}
            <div className="modal-body">
              <div className="row">
                <div className="col-12">
                  <p className="lead text-muted mb-4">
                    {service.description}
                  </p>
                  
                  {/* Service Status */}
                  {getServiceStatus()}
                  
                  <h5 className="mb-3">
                    <i className="fas fa-star text-warning me-2"></i>
                    Key Features & Benefits
                  </h5>
                  
                  <div className="row">
                    {service.features_left && service.features_right ? (
                      <div className="row">
                        <div className="col-6">
                          <h6>You will get access to:</h6>
                          <ul className="list-unstyled">
                            {service.features_left.map((item, idx) => (
                              <li key={idx} className="mb-2">
                                <span className="fa fa-check-circle text-success" style={{ marginRight: 8 }}></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="col-6">
                          <h6>What you’ll learn:</h6>
                          <ul className="list-unstyled">
                            {service.features_right.map((item, idx) => (
                              <li key={idx} className="mb-2">
                                <span className="fa fa-check-circle text-success" style={{ marginRight: 8 }}></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <ul className="list-unstyled">
                        {service.features?.map((item, idx) => (
                          <li key={idx} className="mb-2">
                            <span className="fa fa-check-circle text-success" style={{ marginRight: 8 }}></span>
                            <span dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  
                  {/* Additional Info */}
                  <div className="mt-4 p-3 bg-light rounded">
                    <div className="row text-center">
                      {/* <div className="col-4">
                        <i className="fas fa-users text-primary fa-2x mb-2"></i>
                        <div>
                          <strong>Professional</strong>
                          <br />
                          <small className="text-muted">Access Level</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <i className="fas fa-clock text-success fa-2x mb-2"></i>
                        <div>
                          <strong>24/7</strong>
                          <br />
                          <small className="text-muted">Availability</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <i className="fas fa-headset text-info fa-2x mb-2"></i>
                        <div>
                          <strong>Priority</strong>
                          <br />
                          <small className="text-muted">Support</small>
                        </div>
                      </div> */}
                      <span className="fw-semibold text-primary">
                        {service.summary?.map((line, idx) => (
                          <span key={idx} className={summaryClasses[idx]}>
                            {line}
                            <br />
                          </span>
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={onClose}
              >
                Close
              </button>
              {getActionButton()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceModal;
