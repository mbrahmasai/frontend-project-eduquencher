import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import uitoolkit from "@zoom/videosdk-ui-toolkit";
import "@zoom/videosdk-ui-toolkit/dist/videosdk-ui-toolkit.css";
import { Modal, Button, Form } from 'react-bootstrap';
import { apiService } from '../../../services/api/api.service';
import { useAuth } from '../../../context/AuthContext';
import { all_routes } from "../../router/all_routes";

const VideoPlayer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { idToken } = useAuth();

  // Recording state and refs
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // Whiteboard overlay state
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [penColor, setPenColor] = useState("#000000");
  const [isEraserOn, setIsEraserOn] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const drawing = useRef(false);

  // Session joined state — controls button visibility
  const [sessionStarted, setSessionStarted] = useState(false);
  // Review modal state
  const [showReview, setShowReview] = useState(false);
  // Extract booking_id and tutor_id from URL params
  const searchParams = new URLSearchParams(location.search);
  const bookingIdFromUrl = searchParams.get("bookingId") || '';
  const tutorIdFromUrl = searchParams.get("tutorId") || '';
  const [reviewForm, setReviewForm] = useState({
    booking_id: bookingIdFromUrl,
    tutor_id: tutorIdFromUrl,
    rating: 5,
    comment: '',
    review_text: '',
    title: '',
    is_anonymous: false,
    skills_rating: 5,
    communication_rating: 5,
    punctuality_rating: 5,
    knowledge_rating: 5,
    preparation_rating: 5,
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const sessionNameFromUrl = searchParams.get("sessionName");
    const userNameFromUrl = searchParams.get("userName");
    const isHostFromUrl = searchParams.get("isHost");
    console.log('is host from url',isHostFromUrl)

    const {
      sessionName: sessionNameFromState,
      userName: userNameFromState,
      sessionPasscode: sessionPasscodeFromState,
      isHost: isHostFromState,
    } = (location.state as any) || {};

    console.log('location states zoom',location.state)

    const sessionName = sessionNameFromState || sessionNameFromUrl;
    const userName = userNameFromState || userNameFromUrl;
    const isHost = isHostFromState !== undefined ? Number(isHostFromState) : Number(isHostFromUrl);
    const sessionPasscode = sessionPasscodeFromState || "";

    console.log("Session details:", {
      sessionName,
      userName,
      isHost,
      sessionPasscode
    });

    if (!sessionName) {
      window.alert("Session name is required.");
      navigate("/");
      return;
    }

    const role = isHost === 1 ? 1 : 0;
    const name = userName || `User_${Math.floor(Math.random() * 1000)}`;
    const passcode = sessionPasscode;

    async function startSession() {
      try {
        // Use new backend API for Zoom token
        const res = await fetch("https://eduquencher.com:4000/api/zoom-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionName: sessionName,
            userIdentity: name,
            role: role // 1 for host, 0 for participant
          })
        });
        const data = await res.json();
        const token = data.token;
        console.log("Zoom token:", token);
        if (!token) {
          window.alert("No Zoom token received from backend.");
          return;
        }

        const sessionContainer = document.getElementById("sessionContainer");
        if (!sessionContainer) {
          // Wait for next tick if container not found
          setTimeout(startSession, 100);
          return;
        }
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

        uitoolkit.joinSession(sessionContainer, config as any);

        uitoolkit.onSessionJoined(() => {
          console.log("Zoom session joined");
          setSessionStarted(true);
        });

        uitoolkit.onSessionDestroyed(() => {
          console.log("Zoom session destroyed");
          uitoolkit.destroy();
          setSessionStarted(false);
          // Only show review for learners (not host/tutor)
          if (isHost === 0) {
            setShowReview(true);
          } else {
            navigate(all_routes.getmylearnerbookings);
          }
        });
      } catch (err) {
        console.error("Zoom session error:", err);
        window.alert("Failed to join session. See console for details.");
      }
    }

    startSession();
  }, []);

  // Review form handlers
  const handleReviewChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    setReviewForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? target.checked : value
    }));
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitting(true);
    setReviewSuccess(false);
    try {
      await apiService.createSessionReview(reviewForm, idToken || '');
      setReviewSuccess(true);
      setShowReview(false);
      navigate(all_routes.getmylearnerbookings);
    } catch (err) {
      window.alert('Failed to submit review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  // Recording functions
  const startRecording = async () => {
    try {
      // Get screen stream (with system audio if supported)
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      // Get microphone stream
      let micStream: MediaStream | null = null;
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (micErr) {
        console.warn("Microphone access denied or unavailable.", micErr);
      }

      // Combine tracks
      const tracks = [
        ...screenStream.getVideoTracks(),
        ...screenStream.getAudioTracks(),
        ...(micStream ? micStream.getAudioTracks() : []),
      ];
      const combinedStream = new MediaStream(tracks);

      recordedChunksRef.current = [];

      const mediaRecorder = new MediaRecorder(combinedStream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event: BlobEvent) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.style.display = "none";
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
      window.alert("Recording permission denied or failed to start.");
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
    if (showWhiteboard && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth * 0.7;
      canvas.height = window.innerHeight * 0.7;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineCap = "round";
        ctxRef.current = ctx;
      }
    }
  }, [showWhiteboard]);

  // Update stroke style & width dynamically on penColor or eraser toggle
  useEffect(() => {
    if (ctxRef.current) {
      ctxRef.current.lineWidth = isEraserOn ? 10 : 3;
      ctxRef.current.strokeStyle = isEraserOn ? "white" : penColor;
    }
  }, [penColor, isEraserOn]);

  // Drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const rect = canvasRef.current!.getBoundingClientRect();
    ctxRef.current!.beginPath();
    ctxRef.current!.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    ctxRef.current!.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctxRef.current!.stroke();
  };

  const stopDrawing = () => {
    drawing.current = false;
  };

  const clearWhiteboard = () => {
    if (canvasRef.current && ctxRef.current) {
      ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  return (
    <div>
      {/* Zoom session container */}
      <div
        id="sessionContainer"
        style={{ width: '100%', height: '100vh', overflowY: 'auto', overflowX: 'auto' }}
      >
        {/* Session control buttons: only visible when sessionStarted */}
        {sessionStarted && (
          <div className="d-flex flex-row gap-2 align-items-center p-3 w-10 justify-content-end" style={{ position: "absolute", bottom: 0, right: 0, zIndex: 10, background: "#fff", border: "2px solid #007bff", borderRadius: 8 }}>
            {!isRecording ? (
              <button className="btn btn-success mb-2 shadow-sm" onClick={startRecording}>
                <i className="isax isax-record-circle me-2" /> Start Recording
              </button>
            ) : (
              <button className="btn btn-danger mb-2 shadow-sm" onClick={stopRecording}>
                <i className="isax isax-stop me-2" /> Stop & Save
              </button>
            )}
            <button className="btn btn-primary mb-2 shadow-sm" onClick={() => setShowWhiteboard(true)}>
              <i className="isax isax-edit-2 me-2" /> Whiteboard
            </button>
          </div>
        )}
      </div>

      {/* Whiteboard Modal Overlay */}
      {showWhiteboard && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.3)", zIndex: 10000 }}
        >
          <div
            className="bg-white border border-primary rounded shadow p-3"
            style={{ width: "70vw", height: "70vh", display: "flex", flexDirection: "column", userSelect: "none" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h3 className="mb-0 fw-bold text-primary">Whiteboard</h3>
              <div className="d-flex align-items-center gap-2">
                <input
                  type="color"
                  value={penColor}
                  onChange={e => setPenColor(e.target.value)}
                  title="Select pen color"
                  disabled={isEraserOn}
                  style={{ cursor: isEraserOn ? "not-allowed" : "pointer", width: 40, height: 30, border: "none" }}
                />
                <button
                  className={`btn ${isEraserOn ? "btn-danger" : "btn-primary"} btn-sm shadow-sm`}
                  onClick={() => setIsEraserOn(!isEraserOn)}
                >
                  {isEraserOn ? "Pen" : "Eraser"}
                </button>
                <button className="btn btn-primary btn-sm shadow-sm" onClick={clearWhiteboard}>
                  Clear
                </button>
                <button className="btn btn-danger btn-sm shadow-sm" onClick={() => setShowWhiteboard(false)}>
                  Close
                </button>
              </div>
            </div>
            <canvas
              ref={canvasRef}
              style={{ flex: 1, border: "1px solid #ccc", borderRadius: 5, cursor: "crosshair", background: "#f8f9fa" }}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
            />
          </div>
        </div>
      )}

      {/* Review Modal */}
      <Modal show={showReview} onHide={() => setShowReview(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Leave a Review</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleReviewSubmit}>
          <Modal.Body>
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control name="title" value={reviewForm.title} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Review Text</Form.Label>
              <Form.Control as="textarea" name="review_text" value={reviewForm.review_text} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Comment</Form.Label>
              <Form.Control as="textarea" name="comment" value={reviewForm.comment} onChange={handleReviewChange} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Rating</Form.Label>
              <Form.Control type="number" name="rating" min={1} max={5} value={reviewForm.rating} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Check type="checkbox" label="Submit as anonymous" name="is_anonymous" checked={reviewForm.is_anonymous} onChange={handleReviewChange} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Skills Rating</Form.Label>
              <Form.Control type="number" name="skills_rating" min={1} max={5} value={reviewForm.skills_rating} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Communication Rating</Form.Label>
              <Form.Control type="number" name="communication_rating" min={1} max={5} value={reviewForm.communication_rating} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Punctuality Rating</Form.Label>
              <Form.Control type="number" name="punctuality_rating" min={1} max={5} value={reviewForm.punctuality_rating} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Knowledge Rating</Form.Label>
              <Form.Control type="number" name="knowledge_rating" min={1} max={5} value={reviewForm.knowledge_rating} onChange={handleReviewChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Preparation Rating</Form.Label>
              <Form.Control type="number" name="preparation_rating" min={1} max={5} value={reviewForm.preparation_rating} onChange={handleReviewChange} required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowReview(false)}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={reviewSubmitting}>Submit Review</Button>
          </Modal.Footer>
        </Form>
        {reviewSuccess && <div className="alert alert-success m-3">Review submitted successfully!</div>}
      </Modal>
    </div>
  );
};

export default VideoPlayer;
