import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { all_routes } from '../router/all_routes';
import { useAuth } from '../../context/AuthContext';

function Successpage() {
  const navigate = useNavigate();
  const route = all_routes;
  const { setJustRegistered } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleclick = async () => {
    setLoading(true);
    setJustRegistered(false);
     
    // Check for subscription intent first
    if (localStorage.getItem('intentToSubscribe') === 'true') {
      localStorage.removeItem('intentToSubscribe');
      navigate(route.pricingPlan);
      return;
    }
    // Check for homework plan intent
    if (localStorage.getItem('intentToHomeworkplan') ) {
      navigate(route.homeworkPlans);
      return;
    }    
    // Default navigation
    navigate('/pages/about-us');
    setLoading(false);
  };

  return (
   
      <div style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8fafc',
      }}>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          maxWidth: 400,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
            alt="Success"
            style={{ width: 64, marginBottom: 16 }}
          />
          <p style={{ fontSize: '1.1rem', color: '#374151', marginBottom: 24 }}>
            Successfully created an account.
          </p>
          <button
            className='btn bg-secondary'
            onClick={handleclick}
            style={{
              border: 'none',
              borderRadius: 8,
              padding: '0.75rem 2rem',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}
            disabled={loading}
          >
            {loading ? (
              <span><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Loading...</span>
            ) : (
              'Continue'
            )}
          </button>
          {loading && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(255,255,255,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999,
            }}>
              <span className="spinner-border" role="status" aria-hidden="true"></span>
            </div>
          )}
        </div>
      </div>
    
  );
}

export default Successpage;
