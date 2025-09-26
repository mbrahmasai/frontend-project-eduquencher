import React from 'react';

interface TrialSuccessModalProps {
  open: boolean;
  onClose: () => void;
  plan?: any;
  trialInfo?: any;
}

const TrialSuccessModal: React.FC<TrialSuccessModalProps> = ({ open, onClose, plan, trialInfo }) => {
  if (!open) return null;

  return (
    <div className="modal show" style={{ display: 'block', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4">
          <div className="modal-header bg-success text-white rounded-top-4 border-0">
            <h5 className="modal-title fw-bold text-white">
              <i className="fa fa-check-circle me-2"></i>
              Trial Activated!
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4 text-center">
            <div className="mb-4">
              <div className="avatar avatar-xl bg-success-transparent rounded-circle mx-auto mb-3">
                <i className="fa fa-rocket text-success fs-1"></i>
              </div>
              <h4 className="text-success mb-3">Welcome to {plan?.name}!</h4>
              <p className="text-muted mb-4">
                Your 90-day free trial has been successfully activated. You now have full access to all premium features!
              </p>
            </div>

            {trialInfo && (
              <div className="mb-4 p-3 bg-light rounded-3">
                <div className="row text-center">
                  <div className="col-6">
                    <div className="border-end">
                      <h6 className="text-success mb-1">Trial Status</h6>
                      <p className="mb-0 fw-bold text-capitalize">{trialInfo.status}</p>
                    </div>
                  </div>
                  <div className="col-6">
                    <h6 className="text-primary mb-1">Trial Ends</h6>
                    <p className="mb-0 fw-bold">{trialInfo.trial_end_date}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-primary bg-opacity-10 border border-primary rounded-3 p-3 mb-4">
              <h6 className="fw-bold text-primary mb-2">What's Next?</h6>
              <ul className="list-unstyled text-start mb-0">
                <li className="mb-2">
                  <i className="fa fa-play-circle text-primary me-2"></i>
                  <small className="text-primary">Start exploring all premium features</small>
                </li>
                <li className="mb-2">
                  <i className="fa fa-user-cog text-primary me-2"></i>
                  <small className="text-primary">Set up your profile and preferences</small>
                </li>
                <li className="mb-2">
                  <i className="fa fa-calendar text-primary me-2"></i>
                  <small className="text-primary">We'll notify you before your trial expires</small>
                </li>
                <li>
                  <i className="fa fa-cog text-primary me-2"></i>
                  <small className="text-primary">Manage your subscription in account settings</small>
                </li>
              </ul>
            </div>
          </div>
          <div className="modal-footer border-0 pb-4 pt-0 d-flex justify-content-center">
            <button 
              type="button" 
              className="btn btn-success px-5 fw-semibold shadow-sm" 
              onClick={onClose}
            >
              <i className="fa fa-rocket me-2"></i>
              Let's Get Started!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrialSuccessModal;