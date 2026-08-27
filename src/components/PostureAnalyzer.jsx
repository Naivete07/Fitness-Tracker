import React, { useState, useEffect, useRef } from 'react';
import { Camera, RefreshCw, CheckCircle, AlertTriangle, Info, Play, Pause } from 'lucide-react';
import { playClick } from '../utils/audio';

const EXERCISES = {
  squats: {
    name: 'Bodyweight Squats',
    description: 'Ensure hips descend below parallel, weight stays on heels, and back remains flat.',
    jointRanges: [
      { name: 'Knee Flexion', min: 70, max: 120, label: 'Knee Angle', unit: '°' },
      { name: 'Hip Angle', min: 65, max: 110, label: 'Hip Bend', unit: '°' },
      { name: 'Spine Angle', min: 75, max: 90, label: 'Torso Tilt', unit: '°' }
    ],
    guidelines: [
      'Keep knees aligned over toes (avoid caving inwards).',
      'Lower hips until thighs are parallel to the floor.',
      'Maintain a neutral, flat spine throughout the descent.'
    ]
  },
  plank: {
    name: 'Forearm Plank',
    description: 'Maintain a straight line from ears to heels. Avoid sagging or arching the back.',
    jointRanges: [
      { name: 'Spine Alignment', min: 165, max: 180, label: 'Spine Line', unit: '°' },
      { name: 'Shoulder Angle', min: 80, max: 100, label: 'Elbow Support', unit: '°' },
      { name: 'Neck Angle', min: 155, max: 175, label: 'Head Alignment', unit: '°' }
    ],
    guidelines: [
      'Position elbows directly underneath your shoulders.',
      'Engage glutes and core to prevent lumbar sagging.',
      'Keep head in line with spine, gaze directed at the floor.'
    ]
  },
  press: {
    name: 'Overhead Shoulder Press',
    description: 'Keep wrists stacked above elbows. Avoid excessive arching of the lower back.',
    jointRanges: [
      { name: 'Elbow Flexion', min: 80, max: 180, label: 'Arm Extension', unit: '°' },
      { name: 'Shoulder Flexion', min: 90, max: 175, label: 'Arm Lift', unit: '°' },
      { name: 'Back Curvature', min: 160, max: 180, label: 'Lumbar Arch', unit: '°' }
    ],
    guidelines: [
      'Brace core to stabilize lower back (avoid arching chest).',
      'Push weight straight up, fully locking elbows at top.',
      'Keep wrists aligned directly above elbows in starting position.'
    ]
  }
};

export default function PostureAnalyzer() {
  const [selectedEx, setSelectedEx] = useState('squats');
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [isDemoRunning, setIsDemoRunning] = useState(true);
  
  // Slider state for simulation values
  const [kneeAngle, setKneeAngle] = useState(90);
  const [hipAngle, setHipAngle] = useState(85);
  const [spineAngle, setSpineAngle] = useState(80);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const animationRef = useRef(null);
  const demoFrameRef = useRef(0);

  const exData = EXERCISES[selectedEx];

  // Sync sliders with defaults on exercise change
  useEffect(() => {
    if (selectedEx === 'squats') {
      setKneeAngle(95);
      setHipAngle(88);
      setSpineAngle(82);
    } else if (selectedEx === 'plank') {
      setKneeAngle(172); // Represents Spine Alignment
      setHipAngle(90);   // Represents Shoulder Angle
      setSpineAngle(168); // Represents Neck Angle
    } else {
      setKneeAngle(140); // Represents Elbow Flexion
      setHipAngle(120);  // Represents Shoulder Flexion
      setSpineAngle(174); // Represents Back Curvature
    }
  }, [selectedEx]);

  // Turn Camera On/Off
  useEffect(() => {
    if (isCameraOn) {
      setCameraError(null);
      navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play();
          }
          streamRef.current = stream;
        })
        .catch(err => {
          console.error("Camera access failed:", err);
          setCameraError("Camera access denied or device unavailable. Running interactive simulator mode.");
          setIsCameraOn(false);
        });
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isCameraOn]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  // Compute Posture Score & Feedback based on joint values
  const evaluatePosture = () => {
    let score = 100;
    const warnings = [];

    if (selectedEx === 'squats') {
      // Ideal Knee Flexion: 80 - 110 (Deep Squat)
      if (kneeAngle > 115) {
        score -= (kneeAngle - 115) * 1.5;
        warnings.push('Descend lower: hips should drop parallel to knees.');
      } else if (kneeAngle < 75) {
        score -= (75 - kneeAngle) * 2;
        warnings.push('Too deep: avoid knee hyperextension under heavy load.');
      }
      
      // Spine angle ideal: 78 - 88 (keep torso relatively upright)
      if (spineAngle < 75) {
        score -= (75 - spineAngle) * 2.5;
        warnings.push('Torso tilting too far forward. Chest up!');
      }

      // Hip bend ideal: 70 - 100
      if (hipAngle > 105) {
        score -= (hipAngle - 105) * 1.5;
        warnings.push('Push hips back and bend deeper.');
      }
    } else if (selectedEx === 'plank') {
      // Spine alignment ideal: 170 - 180 (completely straight line)
      if (kneeAngle < 168) {
        score -= (168 - kneeAngle) * 3;
        warnings.push('Sagging lower back! Engage core and raise hips.');
      } else if (kneeAngle > 185) {
        score -= (kneeAngle - 185) * 2.5;
        warnings.push('Hips too high! Flatten your body structure.');
      }

      // Shoulder angle ideal: 85 - 95 (directly stacked under elbows)
      if (hipAngle < 82 || hipAngle > 98) {
        score -= 10;
        warnings.push('Stack elbows directly underneath your shoulders.');
      }
    } else { // Overhead Press
      // Back curvature ideal: 170 - 180 (straight back)
      if (spineAngle < 168) {
        score -= (168 - spineAngle) * 3.5;
        warnings.push('Excessive lower back arching! Brace core.');
      }

      // Elbow Flexion ideal: Full lock out at 180, start at 90
      // In the demo, we assume overhead position
      if (kneeAngle < 155) {
        warnings.push('Extend arms fully at top to lock elbows.');
      }
    }

    const roundedScore = Math.max(25, Math.min(100, Math.round(score)));
    let status = 'Excellent';
    let statusClass = 'badge-excellent';
    if (roundedScore < 70) {
      status = 'Poor Form';
      statusClass = 'badge-caution';
    } else if (roundedScore < 90) {
      status = 'Fair Posture';
      statusClass = 'badge-fair';
    }

    return { score: roundedScore, status, statusClass, warnings };
  };

  const { score: postureScore, status: postureStatus, statusClass: postureStatusClass, warnings: postureWarnings } = evaluatePosture();

  // Canvas skeletal rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const drawOverlay = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw camera target HUD grid overlay
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.15)';
      ctx.lineWidth = 1;
      
      // Vertical crosshair grid
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      // Corner target indicators
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
      ctx.lineWidth = 2.5;
      const cornerSize = 25;
      const pad = 15;
      
      // Top Left Corner
      ctx.beginPath();
      ctx.moveTo(pad, pad + cornerSize); ctx.lineTo(pad, pad); ctx.lineTo(pad + cornerSize, pad);
      // Top Right Corner
      ctx.moveTo(canvas.width - pad - cornerSize, pad); ctx.lineTo(canvas.width - pad, pad); ctx.lineTo(canvas.width - pad, pad + cornerSize);
      // Bottom Left Corner
      ctx.moveTo(pad, canvas.height - pad - cornerSize); ctx.lineTo(pad, canvas.height - pad); ctx.lineTo(pad + cornerSize, canvas.height - pad);
      // Bottom Right Corner
      ctx.moveTo(canvas.width - pad - cornerSize, canvas.height - pad); ctx.lineTo(canvas.width - pad, canvas.height - pad); ctx.lineTo(canvas.width - pad, canvas.height - pad - cornerSize);
      ctx.stroke();

      // 2. Animate values slightly if simulation demo is running
      if (isDemoRunning && !isCameraOn) {
        demoFrameRef.current += 1;
        // Periodic bounce representing a squat repetition
        const phase = (demoFrameRef.current % 180) / 180 * Math.PI * 2;
        const offset = Math.sin(phase); // -1 to +1

        if (selectedEx === 'squats') {
          // Knees bend from 170 (standing) down to 85 (squatted)
          const simulatedKnee = Math.round(125 + offset * 40);
          setKneeAngle(simulatedKnee);
          setHipAngle(Math.round(115 + offset * 30));
          setSpineAngle(Math.round(85 + Math.sin(phase + Math.PI/4) * 5));
        } else if (selectedEx === 'plank') {
          // Plank has static slight shake
          const shake = Math.sin(demoFrameRef.current * 0.1) * 2;
          setKneeAngle(Math.round(172 + shake)); // Spine line
          setHipAngle(90);
          setSpineAngle(Math.round(168 + Math.sin(demoFrameRef.current * 0.05) * 1.5));
        } else { // Press
          // Press arms lock from 90 (start) to 180 (locked)
          const pressOffset = Math.sin(phase);
          setKneeAngle(Math.round(135 + pressOffset * 45)); // Elbow lock
          setHipAngle(Math.round(135 + pressOffset * 40)); // Shoulder angle
          setSpineAngle(Math.round(175 + Math.sin(demoFrameRef.current * 0.08) * 2.5));
        }
      }

      // 3. Draw Dynamic glows for skeletal joint nodes
      const isPostureGood = postureScore >= 80;
      const themeColor = isPostureGood ? '#10b981' : (postureScore >= 60 ? '#f59e0b' : '#ef4444');
      
      // Coordinates mapping based on exercise parameters
      // We draw a stylized glowing skeletal figure
      ctx.shadowBlur = 10;
      ctx.shadowColor = themeColor;

      let joints = {};
      if (selectedEx === 'squats') {
        // Squat side-profile joints
        // Standing: knee flexes to 180. Squat: knee flexes to 90.
        // Let's compute shoulder, hip, knee, ankle joints based on sliders
        const radKnee = (kneeAngle * Math.PI) / 180;
        const radHip = (hipAngle * Math.PI) / 180;
        const radSpine = (spineAngle * Math.PI) / 180;

        const ankle = { x: 300, y: 380 };
        // Ankle to knee length: 90px
        const kneeLength = 95;
        // Calculate knee position (flexes forward slightly)
        const kneeAngleOffset = (180 - kneeAngle) * 0.3 * (Math.PI / 180);
        const knee = {
          x: ankle.x - Math.sin(kneeAngleOffset) * kneeLength,
          y: ankle.y - Math.cos(kneeAngleOffset) * kneeLength
        };

        // Hip coordinate computed using Knee and Hip angles
        const thighLength = 95;
        const hipAngleOffset = (radKnee - (Math.PI / 2)) * 0.5;
        const hip = {
          x: knee.x - Math.cos(hipAngleOffset) * thighLength,
          y: knee.y - Math.sin(hipAngleOffset) * thighLength
        };

        // Torso / shoulder coordinate
        const torsoLength = 105;
        const shoulder = {
          x: hip.x + Math.cos(radSpine) * torsoLength,
          y: hip.y - Math.sin(radSpine) * torsoLength
        };

        const head = { x: shoulder.x + 8, y: shoulder.y - 30 };

        joints = { head, shoulder, hip, knee, ankle };
      } else if (selectedEx === 'plank') {
        // Plank profile joints (lying horizontal)
        // Adjust lower back sag based on kneeAngle (Spine line)
        const spineSagOffset = (175 - kneeAngle) * 1.5;
        const elbow = { x: 420, y: 320 };
        const shoulder = { x: 420, y: 230 };
        const hip = { x: 280, y: 240 + spineSagOffset };
        const knee = { x: 180, y: 245 + spineSagOffset * 0.5 };
        const ankle = { x: 80, y: 250 };
        const head = { x: 480, y: 215 };

        joints = { head, shoulder, elbow, hip, knee, ankle };
      } else { // Press
        // Overhead press joints
        // Knee flex represents Elbow Flexion. Hip flex represents shoulder bend.
        const elbowAngle = (kneeAngle * Math.PI) / 180;
        const shoulderAngle = (hipAngle * Math.PI) / 180;

        const hip = { x: 320, y: 390 };
        const shoulder = { x: 320, y: 240 };
        
        // Elbow position based on shoulder angle
        const armLength = 70;
        const elbow = {
          x: shoulder.x + Math.cos(shoulderAngle) * armLength,
          y: shoulder.y + Math.sin(shoulderAngle) * armLength
        };

        // Hand position based on elbow angle
        const forearmLength = 65;
        // Direction from elbow to hand
        const hand = {
          x: elbow.x + Math.sin(elbowAngle) * forearmLength,
          y: elbow.y - Math.cos(elbowAngle) * forearmLength
        };

        const head = { x: 320, y: 190 };
        const leftHip = { x: 260, y: 390 };

        joints = { head, shoulder, elbow, hand, hip };
      }

      // Draw skeleton bones lines
      ctx.lineWidth = 4;
      ctx.strokeStyle = themeColor;

      const drawBone = (j1, j2) => {
        if (j1 && j2) {
          ctx.beginPath();
          ctx.moveTo(j1.x, j1.y);
          ctx.lineTo(j2.x, j2.y);
          ctx.stroke();
        }
      };

      if (selectedEx === 'squats') {
        drawBone(joints.head, joints.shoulder);
        drawBone(joints.shoulder, joints.hip);
        drawBone(joints.hip, joints.knee);
        drawBone(joints.knee, joints.ankle);
      } else if (selectedEx === 'plank') {
        drawBone(joints.head, joints.shoulder);
        drawBone(joints.shoulder, joints.elbow);
        drawBone(joints.shoulder, joints.hip);
        drawBone(joints.hip, joints.knee);
        drawBone(joints.knee, joints.ankle);
      } else { // Press
        drawBone(joints.hip, joints.shoulder);
        drawBone(joints.shoulder, joints.elbow);
        drawBone(joints.elbow, joints.hand);
      }

      // Draw joint nodes (circles)
      ctx.fillStyle = '#ffffff';
      Object.entries(joints).forEach(([name, coords]) => {
        if (name === 'head') {
          // Draw head circle
          ctx.beginPath();
          ctx.arc(coords.x, coords.y, 14, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = themeColor;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(coords.x, coords.y, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = themeColor;
          ctx.stroke();

          // Text labels for joint node angles
          if (name === 'knee' && selectedEx === 'squats') {
            ctx.shadowBlur = 0;
            ctx.fillStyle = themeColor;
            ctx.font = 'bold 11px Outfit';
            ctx.fillText(`${kneeAngle}°`, coords.x + 15, coords.y + 4);
          } else if (name === 'hip' && selectedEx === 'squats') {
            ctx.shadowBlur = 0;
            ctx.fillStyle = themeColor;
            ctx.font = 'bold 11px Outfit';
            ctx.fillText(`${hipAngle}°`, coords.x + 15, coords.y + 4);
          } else if (name === 'hip' && selectedEx === 'plank') {
            ctx.shadowBlur = 0;
            ctx.fillStyle = themeColor;
            ctx.font = 'bold 11px Outfit';
            ctx.fillText(`${kneeAngle}°`, coords.x + 15, coords.y + 4); // Spine line
          } else if (name === 'elbow' && selectedEx === 'press') {
            ctx.shadowBlur = 0;
            ctx.fillStyle = themeColor;
            ctx.font = 'bold 11px Outfit';
            ctx.fillText(`${kneeAngle}°`, coords.x + 15, coords.y + 4); // Elbow Flexion
          }
        }
      });
      
      ctx.shadowBlur = 0; // Reset shadows
      animationRef.current = requestAnimationFrame(drawOverlay);
    };

    drawOverlay();

    return () => cancelAnimationFrame(animationRef.current);
  }, [selectedEx, isDemoRunning, kneeAngle, hipAngle, spineAngle, isCameraOn, postureScore]);

  const toggleDemoMode = () => {
    playClick();
    setIsDemoRunning(prev => !prev);
  };

  const handleExChange = (exKey) => {
    playClick();
    setSelectedEx(exKey);
  };

  return (
    <div className="card card-analyzer" style={{ width: '100%' }}>
      <div className="card-header">
        <h2 className="card-title">
          <Camera size={18} style={{ stroke: 'var(--color-primary)' }} />
          AI Posture Guard Analyzer
        </h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {Object.keys(EXERCISES).map(key => (
            <button 
              key={key} 
              className={`btn btn-outline ${selectedEx === key ? 'active' : ''}`}
              onClick={() => handleExChange(key)}
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '12px' }}
            >
              {key.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 500 }}>
        {exData.description}
      </p>

      {/* Grid: Camera view & Feedback */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
        
        {/* Posture Viewport viewport */}
        <div className="camera-view-box" style={{ position: 'relative', width: '100%', height: '360px', backgroundColor: '#090d16', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'inset 0 4px 20px rgba(0, 0, 0, 0.4)' }}>
          {isCameraOn && (
            <video 
              ref={videoRef}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
              muted
              playsInline
            />
          )}

          {/* Fallback Static Grid background */}
          {!isCameraOn && (
            <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'linear-gradient(0deg, var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          )}

          {/* Skeletal overlay */}
          <canvas 
            ref={canvasRef}
            width={640}
            height={480}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 4 }}
          />

          {/* Camera status badge */}
          <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', gap: '0.5rem', zIndex: 5 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.75rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 800, color: 'white', backgroundColor: isCameraOn ? 'rgba(59, 130, 246, 0.75)' : 'rgba(245, 158, 11, 0.75)', backdropFilter: 'blur(4px)' }}>
              <span className={`status-dot ${isCameraOn ? 'connected' : ''}`} style={{ backgroundColor: isCameraOn ? '#10b981' : '#f59e0b', boxShadow: isCameraOn ? '0 0 6px #10b981' : 'none' }}></span>
              {isCameraOn ? 'LIVE VIDEO FEED' : 'SIMULATOR MODE'}
            </span>
          </div>

          {/* Camera trigger buttons */}
          <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', zIndex: 5, display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-outline" onClick={toggleDemoMode} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '12px', background: 'rgba(9, 13, 22, 0.65)', color: 'white', border: 'none', backdropFilter: 'blur(4px)' }}>
              {isDemoRunning ? <Pause size={13} /> : <Play size={13} />}
              <span>{isDemoRunning ? 'Pause Demo' : 'Play Demo'}</span>
            </button>
            <button className="btn btn-primary" onClick={() => { playClick(); setIsCameraOn(!isCameraOn); }} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '12px', background: 'var(--grad-steps)' }}>
              <Camera size={13} />
              <span>{isCameraOn ? 'Turn Off Cam' : 'Start AI Cam'}</span>
            </button>
          </div>
        </div>

        {/* Posture Score & Assessment Column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            {/* Display posture score card */}
            <div style={{ padding: '1.25rem', background: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: '20px', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase' }}>Posture Score</span>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: postureScore >= 80 ? 'var(--color-success)' : (postureScore >= 70 ? 'var(--color-warning)' : 'var(--color-danger)') }}>
                  {postureScore}%
                </div>
              </div>
              <span className={`health-status-badge ${postureStatusClass}`} style={{ marginBottom: 0 }}>
                {postureStatus}
              </span>
            </div>

            {/* Checklist of tips */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-main)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle size={15} style={{ stroke: 'var(--color-success)' }} />
                Guideline Checkpoints
              </h4>
              {exData.guidelines.map((tip, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.65rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.5rem', lineHeight: '1.4' }}>
                  <span style={{ color: 'var(--color-success)', fontWeight: 800 }}>✓</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>

            {/* Warning Feedback Panel */}
            {postureWarnings.length > 0 && (
              <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '16px', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-danger)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <AlertTriangle size={15} style={{ stroke: 'var(--color-danger)' }} />
                  AI Posture Adjustments Required
                </h4>
                {postureWarnings.map((w, idx) => (
                  <p key={idx} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.25rem', lineHeight: '1.4' }}>
                    • {w}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Interactive fallbacks: Sliders when Demo is paused */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginBottom: '0.75rem' }}>
              <Info size={14} style={{ stroke: 'var(--color-primary)' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {isDemoRunning ? 'Pause the demo to manually adjust skeletal values:' : 'Manually adjust angles to test AI scoring:'}
              </span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {selectedEx === 'squats' && (
                <>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Knee Angle</span>
                      <span>{kneeAngle}°</span>
                    </div>
                    <input 
                      type="range" min="60" max="170" step="1" value={kneeAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setKneeAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Hip Bend</span>
                      <span>{hipAngle}°</span>
                    </div>
                    <input 
                      type="range" min="50" max="150" step="1" value={hipAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setHipAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Torso Tilt</span>
                      <span>{spineAngle}°</span>
                    </div>
                    <input 
                      type="range" min="60" max="90" step="1" value={spineAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setSpineAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                </>
              )}

              {selectedEx === 'plank' && (
                <>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Spine Line Angle</span>
                      <span>{kneeAngle}°</span>
                    </div>
                    <input 
                      type="range" min="150" max="190" step="1" value={kneeAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setKneeAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Neck Extension</span>
                      <span>{spineAngle}°</span>
                    </div>
                    <input 
                      type="range" min="140" max="180" step="1" value={spineAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setSpineAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                </>
              )}

              {selectedEx === 'press' && (
                <>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Elbow Flexion</span>
                      <span>{kneeAngle}°</span>
                    </div>
                    <input 
                      type="range" min="80" max="180" step="1" value={kneeAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setKneeAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <span>Lumbar Curvature</span>
                      <span>{spineAngle}°</span>
                    </div>
                    <input 
                      type="range" min="145" max="180" step="1" value={spineAngle} 
                      onChange={(e) => { setIsDemoRunning(false); setSpineAngle(parseInt(e.target.value)); }}
                      className="slider-input" style={{ accentColor: 'var(--color-primary)' }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

      </div>

      {cameraError && (
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <Info size={16} style={{ stroke: 'var(--color-warning)', flexShrink: 0 }} />
          <span>{cameraError}</span>
        </div>
      )}
    </div>
  );
}
