import React from 'react';
import { useNavigate } from 'react-router-dom';

function Successpage() {
  const navigate = useNavigate();

  return (
   
      <div style={{
        background: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'column',
        margin: '5rem auto',
        borderRadius: 16,
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        maxWidth: 400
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
        // onClick={() => navigate('/login')}
          style={{
            border: 'none',
            borderRadius: 8,
            padding: '0.75rem 2rem',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Continue
        </button>
      </div>
    
  );
}

export default Successpage;
