import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import uitoolkit from '@zoom/videosdk-ui-toolkit';
import '@zoom/videosdk-ui-toolkit/dist/videosdk-ui-toolkit.css';

export default function VideoPlayer() {
  const location = useLocation();
  const navigate = useNavigate();

  // Recording state and refs
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  // Whiteboard overlay state
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [penColor, setPenColor] = useState('#000000');
  const [isEraserOn, setIsEraserOn] = useState(false);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const drawing = useRef(false);

  // Session joined state — controls button visibility
  const [sessionStarted, setSessionStarted] = useState(false);

  // Parse URL params and state
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const sessionNameFromUrl = searchParams.get('sessionName');
    const userNameFromUrl = searchParams.get('userName');
    const isHostFromUrl = searchParams.get('isHost') === 'true';

    const {
      sessionName: sessionNameFromState,
      userName: userNameFromState,
      sessionPasscode: sessionPasscodeFromState,
      isHost: isHostFromState,
    } = location.state || {};

    const sessionName = sessionNameFromState || sessionNameFromUrl;
    const userName = userNameFromState || userNameFromUrl;
    const isHost = typeof isHostFromState === 'boolean' ? isHostFromState : isHostFromUrl;
    const sessionPasscode = sessionPasscodeFromState || '';

    if (!sessionName) {
      alert('Session name is required.');
      navigate('/');
      return;
    }

    const role = isHost ? 1 : 0;
    const name = userName || `User_${Math.floor(Math.random() * 1000)}`;
    const passcode = sessionPasscode;

    async function startSession() {
      try {
        const res = await fetch(
          `http://localhost:4000/generate_jwt?sessionName=${encodeURIComponent(sessionName)}&role=${role}`
        );
        const data = await res.json();
        const token = data.token;

        const sessionContainer = document.getElementById('sessionContainer');

        const config = {
          videoSDKJWT: token,
          sessionName,
          userName: name,
          sessionPasscode: passcode,
          features: [
            'video',
            'audio',
            'chat',
            'share',
            'preview',
            'users',
            'settings',
            'viewMode',
            'leave',
            'header',
            'footer',
          ],
        };

        uitoolkit.joinSession(sessionContainer, config);

        // Show buttons only when session fully joined (preview ended)
        uitoolkit.onSessionJoined(() => {
          setSessionStarted(true);
        });

        uitoolkit.onSessionDestroyed(() => {
          uitoolkit.destroy();
          setSessionStarted(false);  // Hide buttons when session ends
          navigate('/');
        });
      } catch (err) {
        console.error(err);
        alert('Failed to join session. See console for details.');
        navigate('/');
      }
    }

    startSession();
  }, [location, navigate]);

  // Recording functions - capture current tab (Chrome-only hint)
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          displaySurface: 'browser', // Hint for current tab
          logicalSurface: true,
          preferCurrentTab: true, // Chrome-only experimental flag
        },
        audio: true,
      });

      recordedChunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `zoom-recording-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      alert('Recording permission denied or failed to start.');
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  // Setup canvas size once when whiteboard opens
  useEffect(() => {
    if (showWhiteboard) {
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth * 0.7;
      canvas.height = window.innerHeight * 0.7;
      const ctx = canvas.getContext('2d');
      ctx.lineCap = 'round';
      ctxRef.current = ctx;
    }
  }, [showWhiteboard]);

  // Update stroke style & width dynamically on penColor or eraser toggle (NO canvas reset!)
  useEffect(() => {
    if (ctxRef.current) {
      ctxRef.current.lineWidth = isEraserOn ? 10 : 3;
      ctxRef.current.strokeStyle = isEraserOn ? 'white' : penColor;
    }
  }, [penColor, isEraserOn]);

  // Drawing handlers
  const startDrawing = (e) => {
    drawing.current = true;
    const rect = canvasRef.current.getBoundingClientRect();
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e) => {
    if (!drawing.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    ctxRef.current.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctxRef.current.stroke();
  };

  const stopDrawing = () => {
    drawing.current = false;
  };

  const clearWhiteboard = () => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <>
      {/* Controls only shown after session joined */}
      {sessionStarted && (
        <div
          style={{
            position: 'fixed',
            top: 60,
            right: 20,
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            alignItems: 'flex-end',
          }}
        >
          {!isRecording ? (
            <button
              onClick={startRecording}
              style={{
                padding: '10px 20px',
                backgroundColor: 'green',
                color: '#fff',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Start Recording
            </button>
          ) : (
            <button
              onClick={stopRecording}
              style={{
                padding: '10px 20px',
                backgroundColor: 'red',
                color: '#fff',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Stop & Save
            </button>
          )}

          {/* Whiteboard button */}
          <button
            onClick={() => setShowWhiteboard(true)}
            style={{
              padding: '10px 20px',
              backgroundColor: '#0046be',
              color: '#fff',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Whiteboard
          </button>
        </div>
      )}

      {/* Zoom session container */}
      <div id="sessionContainer" style={{ width: '100%', height: '100vh' }}></div>

      {/* Whiteboard Modal Overlay */}
      {showWhiteboard && (
        <div
          style={{
            position: 'fixed',
            top: '10%',
            left: '15%',
            width: '70%',
            height: '70%',
            backgroundColor: 'white',
            border: '2px solid #0046be',
            borderRadius: '10px',
            zIndex: 10000,
            boxShadow: '0 0 15px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            padding: '10px',
            userSelect: 'none',
          }}
        >
          <div
            style={{
              marginBottom: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <h3 style={{ margin: 0 }}>Whiteboard</h3>
            <div>
              <input
                type="color"
                value={penColor}
                onChange={(e) => setPenColor(e.target.value)}
                title="Select pen color"
                disabled={isEraserOn}
                style={{ marginRight: 10, cursor: isEraserOn ? 'not-allowed' : 'pointer', width: 40, height: 30, border: 'none' }}
              />
              <button
                onClick={() => setIsEraserOn(!isEraserOn)}
                style={{
                  marginRight: 10,
                  padding: '5px 10px',
                  backgroundColor: isEraserOn ? '#cc0000' : '#0046be',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                {isEraserOn ? 'Pen' : 'Eraser'}
              </button>
              <button
                onClick={clearWhiteboard}
                style={{
                  marginRight: 10,
                  padding: '5px 10px',
                  backgroundColor: '#0046be',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
              <button
                onClick={() => setShowWhiteboard(false)}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#cc0000',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            style={{ flex: 1, border: '1px solid #ccc', borderRadius: '5px', cursor: 'crosshair' }}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        </div>
      )}
    </>
  );
}




/*
//updated with recording option - client sided.
import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import uitoolkit from '@zoom/videosdk-ui-toolkit';
import '@zoom/videosdk-ui-toolkit/dist/videosdk-ui-toolkit.css';

export default function VideoPlayer() {
  const location = useLocation();
  const navigate = useNavigate();

  // Recording state and refs
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  // Parse URL params and state
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const sessionNameFromUrl = searchParams.get('sessionName');
    const userNameFromUrl = searchParams.get('userName');
    const isHostFromUrl = searchParams.get('isHost') === 'true';

    const {
      sessionName: sessionNameFromState,
      userName: userNameFromState,
      sessionPasscode: sessionPasscodeFromState,
      isHost: isHostFromState,
    } = location.state || {};

    const sessionName = sessionNameFromState || sessionNameFromUrl;
    const userName = userNameFromState || userNameFromUrl;
    const isHost = typeof isHostFromState === 'boolean' ? isHostFromState : isHostFromUrl;
    const sessionPasscode = sessionPasscodeFromState || '';

    if (!sessionName) {
      alert('Session name is required.');
      navigate('/');
      return;
    }

    const role = isHost ? 1 : 0;
    const name = userName || `User_${Math.floor(Math.random() * 1000)}`;
    const passcode = sessionPasscode;

    console.log(`Joining as: ${isHost ? 'Host' : 'Participant'}, Role: ${role}`);

    async function startSession() {
      try {
        const res = await fetch(
          `http://localhost:4000/generate_jwt?sessionName=${encodeURIComponent(sessionName)}&role=${role}`
        );
        const data = await res.json();
        const token = data.token;

        const sessionContainer = document.getElementById('sessionContainer');

        const config = {
          videoSDKJWT: token,
          sessionName,
          userName: name,
          sessionPasscode: passcode,
          features: [
            'video',
            'audio',
            'chat',
            'share',
            'preview',
            'users',
            'settings',
            'viewMode',
            'leave',
            'header',
            'footer',
          ],
        };

        uitoolkit.joinSession(sessionContainer, config);

        uitoolkit.onSessionDestroyed(() => {
          uitoolkit.destroy();
          navigate('/');
        });
      } catch (err) {
        console.error(err);
        alert('Failed to join session. See console for details.');
        navigate('/');
      }
    }

    startSession();
  }, [location, navigate]);

  // Recording functions
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      recordedChunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `zoom-recording-${Date.now()}.webm`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      alert('Recording permission denied or failed to start.');
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <>
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 999 }}>
        {!isRecording ? (
          <button
            onClick={startRecording}
            style={{
              padding: '10px 20px',
              backgroundColor: 'green',
              color: '#fff',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Start Recording
          </button>
        ) : (
          <button
            onClick={stopRecording}
            style={{
              padding: '10px 20px',
              backgroundColor: 'red',
              color: '#fff',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Stop & Save
          </button>
        )}
      </div>

      <div id="sessionContainer" style={{ width: '100%', height: '100vh' }}></div>
    </>
  );
}
*/