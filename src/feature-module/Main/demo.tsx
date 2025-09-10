import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Demo = () => {
  const { activeRole } = useAuth();
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Demo Page</h1>
      <p>This page will soon feature a step-by-step tutorial and tool walkthrough for {activeRole.toLowerCase()}. Please check back shortly</p>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }} data-aos="fade-up">
        <div style={{ position: 'relative', width: '700px', maxWidth: '100%', paddingBottom: '45%', height: 0 }}>
          <iframe
            src="https://www.youtube.com/embed/BYrNFGd01VI?si=NwyT3JF9jiZMF7Yl"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Demo;
