import React, { useState } from "react";

const BetaNotice = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    // Store in localStorage to remember user's preference
    localStorage.setItem('betaNoticeHidden', 'true');
  };

  // Check if user has previously hidden the notice
  React.useEffect(() => {
    const isHidden = localStorage.getItem('betaNoticeHidden');
    if (isHidden === 'true') {
      setIsVisible(false);
    }
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="beta-notice-ribbon">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between py-2">
          <div className="d-flex align-items-center">
            <span className="beta-notice-text">
              🚧 <strong>Beta Notice:</strong> You're currently viewing the beta version of EduQuencher. We're actively refining features and design based on your feedback.
            </span>
          </div>
          <button 
            className="beta-notice-close btn-close" 
            onClick={handleClose}
            aria-label="Close beta notice"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BetaNotice;
