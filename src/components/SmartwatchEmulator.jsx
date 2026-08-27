import React, { useState, useEffect, useRef } from 'react';
import { playClick, playChime } from '../utils/audio';

const MOCK_DEVICES = [
  { id: 'w1', name: 'Google Pixel Watch 3', brand: 'Google', rssid: '-48 dBm' },
  { id: 'w2', name: 'Samsung Galaxy Watch 6', brand: 'Samsung', rssid: '-62 dBm' },
  { id: 'w3', name: 'Apple Watch Series 9', brand: 'Apple', rssid: '-55 dBm' },
  { id: 'w4', name: 'Garmin Venu 3 Health', brand: 'Garmin', rssid: '-39 dBm' }
];

export default function SmartwatchEmulator({
  connectedDevice,
  onConnect,
  onDisconnect,
  dailySteps,
  stepGoal,
  onAddSteps,
  isWorkoutRunning,
  workoutType,
  onStartWorkout,
  onStopWorkout,
  liveBpm,
  setLiveBpm
}) {
  const [screen, setScreen] = useState('clock'); // clock, heart, workout, scanner
  const [isScanning, setIsScanning] = useState(false);
  const [scannedDevices, setScannedDevices] = useState([]);
  const [timeStr, setTimeStr] = useState('10:09');
  
  // Timer for watch digital clock
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      const hrs = d.getHours().toString().padStart(2, '0');
      const mins = d.getMinutes().toString().padStart(2, '0');
      setTimeStr(`${hrs}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Crown click cycles watch screen
  const handleCrownClick = () => {
    playClick();
    if (!connectedDevice) {
      setScreen('scanner');
      return;
    }
    if (screen === 'clock') setScreen('heart');
    else if (screen === 'heart') setScreen('workout');
    else setScreen('clock');
  };

  const startScan = () => {
    playClick();
    setIsScanning(true);
    setScannedDevices([]);
    setScreen('scanner');
    
    setTimeout(() => {
      setScannedDevices(MOCK_DEVICES);
      setIsScanning(false);
    }, 1500);
  };

  const handleDeviceSelect = (device) => {
    playChime();
    onConnect(device);
    setScreen('clock');
  };

  const handleDisconnect = () => {
    playClick();
    onDisconnect();
    setScreen('scanner');
  };

  // Render smartwatch display screen content
  const renderWatchScreen = () => {
    if (!connectedDevice || screen === 'scanner') {
      return (
        <div className="watch-display-container scanner-screen">
          {isScanning ? (
            <div className="watch-scanner-loading">
              <div className="watch-radar-pulse"></div>
              <span style={{ fontSize: '1.75rem' }}>🔍</span>
              <div className="watch-text-small" style={{ marginTop: '0.5rem', fontWeight: 700 }}>Scanning...</div>
            </div>
          ) : scannedDevices.length > 0 ? (
            <div className="watch-device-scroll-list">
              <div className="watch-text-small" style={{ fontWeight: 800, marginBottom: '0.4rem', color: '#ffb547' }}>Select Watch</div>
              {scannedDevices.map(d => (
                <button key={d.id} className="watch-list-btn" onClick={() => handleDeviceSelect(d)}>
                  {d.name.split(' ')[0]} {d.name.split(' ').slice(-1)}
                </button>
              ))}
              <button className="watch-list-btn close" onClick={() => setScreen('clock')} style={{ marginTop: '0.2rem' }}>Back</button>
            </div>
          ) : (
            <div className="watch-offline-face">
              <span style={{ fontSize: '2.5rem' }}>📴</span>
              <div className="watch-text-small" style={{ margin: '0.5rem 0', fontWeight: 600 }}>Watch Offline</div>
              <button className="watch-action-btn" onClick={startScan}>Pair Device</button>
            </div>
          )}
        </div>
      );
    }

    if (screen === 'clock') {
      const percentage = Math.min(Math.round((dailySteps / stepGoal) * 100), 100);
      const strokeDashoffset = 251 - (percentage / 100) * 251; // 2 * PI * 40 (r=40)
      
      return (
        <div className="watch-display-container clock-face" onClick={handleCrownClick}>
          {/* Circular progress arc */}
          <svg className="watch-progress-svg" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="watch-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="40" className="watch-arc-bg" />
            <circle cx="50" cy="50" r="40" className="watch-arc-progress" style={{ strokeDasharray: 251, strokeDashoffset, stroke: 'url(#watch-ring-gradient)' }} />
          </svg>
          
          <div className="watch-time">{timeStr}</div>
          <div className="watch-heart-rate-mini">❤️ {liveBpm || '--'}</div>
          
          <div className="watch-metrics-mini">
            <div className="watch-step-count">{dailySteps.toLocaleString()}</div>
            <div className="watch-step-label">STEPS</div>
          </div>
        </div>
      );
    }

    if (screen === 'heart') {
      return (
        <div className="watch-display-container heart-screen" onClick={handleCrownClick}>
          <div className="watch-pulse-heart">❤️</div>
          <div className="watch-live-bpm">{liveBpm || '--'}</div>
          <div className="watch-text-small" style={{ opacity: 0.7, fontSize: '0.7rem', fontWeight: 700 }}>LIVE HEART RATE</div>
          
          <svg className="watch-ecg-svg" viewBox="0 0 100 30">
            <path className="watch-ecg-line" d="M0,15 L30,15 L35,8 L40,22 L45,15 L50,15 L55,3 L60,27 L65,15 L100,15" />
          </svg>
        </div>
      );
    }

    if (screen === 'workout') {
      return (
        <div className="watch-display-container workout-screen">
          <div className="watch-text-small" style={{ fontWeight: 800, marginBottom: '0.5rem', color: '#05cd99' }}>Workout Hub</div>
          {isWorkoutRunning ? (
            <div style={{ textAlign: 'center', width: '100%' }}>
              <div className="watch-text-small" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                {workoutType} Active
              </div>
              <div className="watch-live-steps" style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0.2rem 0' }}>
                {dailySteps.toLocaleString()} stps
              </div>
              <button className="watch-action-btn stop" onClick={() => { playClick(); onStopWorkout(); }}>
                Stop
              </button>
            </div>
          ) : (
            <div className="watch-workout-modes">
              <button className="watch-mode-pill" onClick={() => { playClick(); onStartWorkout('walking'); }}>🚶 Walk</button>
              <button className="watch-mode-pill" onClick={() => { playClick(); onStartWorkout('running'); }}>🏃 Run</button>
              <button className="watch-list-btn close" onClick={() => setScreen('clock')} style={{ padding: '0.25rem', width: '60%', margin: '0.5rem auto 0' }}>Exit</button>
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="watch-outer-container">
      <div className="watch-card-info">
        <h3>Smartwatch Companion</h3>
        <p>Interactive smartwatch virtual twin. Controls dashboard activities, measures pulse, and streams step telemetry.</p>
        
        {connectedDevice ? (
          <div className="watch-connection-pill active">
            <span className="watch-connection-dot"></span>
            Synced with {connectedDevice.name}
            <button className="watch-disconnect-btn" onClick={handleDisconnect}>Disconnect</button>
          </div>
        ) : (
          <div className="watch-connection-pill">
            <span className="watch-connection-dot offline"></span>
            No Wearable Connected
          </div>
        )}
      </div>

      {/* Virtual Smartwatch HTML/CSS Casing */}
      <div className="virtual-watch-casing">
        {/* Bezel Ring Reflection */}
        <div className="watch-bezel">
          <div className="watch-glass-reflection"></div>
          {/* AMOLED Dial Screen */}
          <div className="watch-dial-screen">
            {renderWatchScreen()}
          </div>
        </div>
        
        {/* Physical metal side button (Digital Crown) */}
        <button className="watch-physical-crown" onClick={handleCrownClick} title="Press Crown to change Watch Display"></button>
        
        {/* Watch straps */}
        <div className="watch-strap-top"></div>
        <div className="watch-strap-bottom"></div>
      </div>
    </div>
  );
}
