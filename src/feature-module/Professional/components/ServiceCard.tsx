import React from 'react';
import { ProfessionalService } from '../types/professional.types';

interface ServiceCardProps {
  service: ProfessionalService;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <div 
      className="card h-100 service-card shadow-sm" 
      onClick={onClick} 
      style={{ 
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        border: '1px solid #e9ecef'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        e.currentTarget.style.borderColor = '#007bff';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.borderColor = '#e9ecef';
      }}
    >
      <div className="card-body d-flex flex-column">
        <div className="text-center mb-3">
          <div className="service-icon mb-3" style={{ fontSize: '2.5rem' }}>
            {service.icon}
          </div>
          <span className="badge bg-primary mb-2">{service.category}</span>
        </div>
        
        <h5 className="card-title text-center">{service.title}</h5>
        <p className="card-text text-muted text-center flex-grow-1">
          {service.description}
        </p>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              {(service.features?.length ?? (service.features_left?.length || 0) + (service.features_right?.length || 0))} features
            </small>
            <i className="fas fa-arrow-right text-primary"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
