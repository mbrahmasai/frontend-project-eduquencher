import React from 'react';
import { useAuth } from '../../context/AuthContext';

const VIDEO_CONTAINER_STYLE: React.CSSProperties = {
  width: '100%',
  maxWidth: 700,
  aspectRatio: '16/9',
  background: '#fff',
  borderRadius: 12,
  boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
  overflow: 'hidden',
  margin: '0 auto',
  position: 'relative'
};

const Demo = () => {
  const { activeRole } = useAuth();
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Demo Page</h1>
      {/* <p>
        This page will soon feature a step-by-step tutorial and tool walkthrough for {activeRole.toLowerCase()}. Please check back shortly
      </p> */}
      <div style={{ maxWidth: 700, margin: '2rem auto 0 auto' }} data-aos="fade-up">
       {/* Youtube Video */}
        {/* <div style={{ ...VIDEO_CONTAINER_STYLE, marginBottom: '2.5rem' }}>
          <iframe
            src="https://www.youtube.com/embed/BYrNFGd01VI?si=NwyT3JF9jiZMF7Yl"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 12,
              position: 'absolute',
              inset: 0
            }}
          ></iframe>
        </div> */}

        <div style={{ marginBottom: '3.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Quick Start Guide for Academic Learners</h3>
          <div style={VIDEO_CONTAINER_STYLE}>
            <video
              controls
              controlsList="nodownload"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 12,
                background: '#fff',
                objectFit: 'cover',
                position: 'absolute',
                inset: 0
              }}
            >
              <source src="/video/NEW Eduquencher Learner Training 20250911.webm" type="video/webm" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
   
        <div style={{ marginBottom: '3.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Quick Start Guide for Tutors</h3>
          <div style={VIDEO_CONTAINER_STYLE}>
            <video
              controls
              controlsList="nodownload"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 12,
                background: '#fff',
                objectFit: 'cover',
                position: 'absolute',
                inset: 0
              }}
            >
              <source src="/video/NEW Eduquencher TUTOR training 20250911.webm" type="video/webm" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

         <div style={{ marginBottom: '3.5rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Quick Start Guide for Professionals</h3>
          <div style={VIDEO_CONTAINER_STYLE}>
            <video
              controls
              controlsList="nodownload"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 12,
                background: '#fff',
                objectFit: 'cover',
                position: 'absolute',
                inset: 0
              }}
            >
              <source src="/video/NEW Eduquencher Professional Training 20250917.webm" type="video/webm" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>  
    </div>
  );
};

export default Demo;
