import React from 'react';
import ImageWithBasePath from '../../core/common/imageWithBasePath';
import { MaintenanceConfig } from '../../config/maintenance/maintenance.config';
import './MaintenancePage.scss';

interface MaintenancePageProps {
  config?: MaintenanceConfig;
  type?: 'scheduled' | 'emergency' | 'api_error';
  estimatedTime?: string;
  message?: string;
}

const MaintenancePage: React.FC<MaintenancePageProps> = ({ 
  config,
  type = 'scheduled', 
  estimatedTime,
  message 
}) => {
  // Use config if provided, otherwise fall back to props
  const maintenanceType = config?.type || type;
  const maintenanceMessage = config?.message || message;
  const maintenanceEstimatedTime = config?.estimatedTime || estimatedTime;
  const showFeatures = config?.showFeatures !== false;
  const showContact = config?.showContact !== false;
  const contactEmail = config?.contactEmail || 'support@eduquencher.com';
  const socialLinks = config?.socialLinks;

  const getMaintenanceContent = () => {
    switch (maintenanceType) {
      case 'emergency':
        return {
          title: config?.title || 'Emergency Maintenance',
          subtitle: 'We\'re working to fix an unexpected issue',
          icon: '⚡',
          defaultMessage: 'We\'re experiencing technical difficulties and are working hard to resolve them as quickly as possible.'
        };
      case 'api_error':
        return {
          title: config?.title || 'Service Temporarily Unavailable',
          subtitle: 'Our servers are currently experiencing issues',
          icon: '🔧',
          defaultMessage: 'We\'re aware of the issue and our team is working to restore service. Please try again in a few minutes.'
        };
      default:
        return {
          title: config?.title || 'Scheduled Maintenance',
          subtitle: 'We\'re making EduQuencher even better',
          icon: '🛠️',
          defaultMessage: 'We\'re currently performing scheduled maintenance to improve your experience.'
        };
    }
  };

  const content = getMaintenanceContent();

  return (
    <div className="maintenance-page">
      <div className="maintenance-container">
       

        {/* Maintenance Icon */}
        <div className="maintenance-icon">
          <span className="icon-emoji">{content.icon}</span>
        </div>

        {/* Content Section */}
        <div className="maintenance-content">
          <h1 className="maintenance-title">{content.title}</h1>
          <h2 className="maintenance-subtitle">{content.subtitle}</h2>
          
          <div className="maintenance-message">
            <p>{maintenanceMessage || content.defaultMessage}</p>
          </div>

          {maintenanceEstimatedTime && (
            <div className="estimated-time">
              <div className="time-badge">
                <span className="time-icon">⏱️</span>
                <span>Estimated completion: {maintenanceEstimatedTime}</span>
              </div>
            </div>
          )}

          {/* Features List - only show if enabled in config */}
          {showFeatures && (
            <div className="maintenance-features">
              <h3>What we're working on:</h3>
              <ul>
                <li>
                  <span className="feature-icon">🚀</span>
                  Performance improvements
                </li>
                <li>
                  <span className="feature-icon">🔒</span>
                  Enhanced security
                </li>
                <li>
                  <span className="feature-icon">✨</span>
                  New features and bug fixes
                </li>
              </ul>
            </div>
          )}

          {/* Contact Information - only show if enabled in config */}
          {showContact && (
            <div className="maintenance-contact">
              <p>Need immediate assistance?</p>
              <div className="contact-options">
                <a href={`mailto:${contactEmail}`} className="contact-link">
                  <span className="contact-icon">📧</span>
                  {contactEmail}
                </a>
                {socialLinks?.twitter && (
                  <a href={`https://twitter.com/${socialLinks.twitter.replace('@', '')}`} className="contact-link" target="_blank" rel="noopener noreferrer">
                    <span className="contact-icon">🐦</span>
                    {socialLinks.twitter}
                  </a>
                )}
                {socialLinks?.facebook && (
                  <a href={socialLinks.facebook} className="contact-link" target="_blank" rel="noopener noreferrer">
                    <span className="contact-icon">�</span>
                    Facebook
                  </a>
                )}
                {socialLinks?.instagram && (
                  <a href={socialLinks.instagram} className="contact-link" target="_blank" rel="noopener noreferrer">
                    <span className="contact-icon">📷</span>
                    Instagram
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Refresh Button */}
          <div className="maintenance-actions">
            <button 
              className="refresh-btn"
              onClick={() => {
                if (config?.redirectAfterMaintenance) {
                  window.location.href = config.redirectAfterMaintenance;
                } else {
                  window.location.reload();
                }
              }}
            >
              <span className="refresh-icon">🔄</span>
              Check Again
            </button>
          </div>
        </div>

        {/* Progress Animation */}
        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <p className="progress-text">Working on it...</p>
        </div>

        {/* Footer */}
        <div className="maintenance-footer">
          <p>&copy; 2025 EduQuencher. We'll be back soon!</p>
        </div>
      </div>
    </div>
  );
};

export default MaintenancePage;
