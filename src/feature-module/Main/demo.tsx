import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Demo = () => {
  const { activeRole } = useAuth();
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Demo Page</h1>
      <p>This page will soon feature a step-by-step tutorial and tool walkthrough for {activeRole.toLowerCase()}. Please check back shortly</p>
      {/* <button className="btn btn-primary">Click Me</button> */}
    </div>
  );
};

export default Demo;
