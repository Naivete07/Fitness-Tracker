import React, { useState } from 'react';
import { playClick } from '../utils/audio';

export default function SleepStageTracker({ sleepHours, setSleepHours }) {
  const [activeStage, setActiveStage] = useState(null);

  // Computations based on hours
  const calculateSleepScore = (hours) => {
    // Ideal: 7.5 to 8.5 hours
    if (hours >= 7.5 && hours <= 8.5) return 96;
    if (hours > 8.5) {
      const diff = hours - 8.5;
      return Math.round(96 - (diff * 8));
    }
    const diff = 7.5 - hours;
    return Math.round(96 - (diff * 15));
  };

  const score = calculateSleepScore(sleepHours);
  
  // Calculate relative durations of stages
  // Deep sleep = ~20%, REM = ~25%, Light = ~55%
  const deepHrs = (sleepHours * 0.20).toFixed(1);
  const remHrs = (sleepHours * 0.25).toFixed(1);
  const lightHrs = (sleepHours * 0.55).toFixed(1);

  const stages = [
    { name: 'Deep Sleep', percentage: 20, hours: deepHrs, color: '#7f00ff', desc: 'Restores physical energy, repairs tissues, and releases growth hormones.' },
    { name: 'REM Sleep', percentage: 25, hours: remHrs, color: '#ff007f', desc: 'Crucial for cognitive function, memory synthesis, learning retention, and emotional balance.' },
    { name: 'Light Sleep', percentage: 55, hours: lightHrs, color: '#00d2ff', desc: 'Consolidates memories and prepares the brain for transition into deeper sleep phases.' }
  ];

  const handleStageClick = (stage) => {
    playClick();
    setActiveStage(prev => prev === stage.name ? null : stage.name);
  };

  const getScoreRating = (val) => {
    if (val >= 90) return { label: 'Restorative', color: 'var(--color-success)' };
    if (val >= 70) return { label: 'Optimal', color: 'var(--color-warning)' };
    return { label: 'Deficient', color: 'var(--color-danger)' };
  };

  const rating = getScoreRating(score);

  return (
    <div className="card card-sleep">
      <div className="card-header">
        <h2 className="card-title">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--color-purple)" stroke-width="2.5" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          Sleep Quality & Stages Tracker
        </h2>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>Sleep Score: {score}/100</span>
      </div>

      <div className="sleep-slider-container" style={{ margin: '1rem 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Total Duration</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-purple)' }}>{sleepHours} hrs</span>
        </div>
        <input 
          type="range" 
          min="4" 
          max="12" 
          step="0.5" 
          value={sleepHours} 
          onChange={(e) => { setSleepHours(parseFloat(e.target.value)); }} 
          className="slider-input" 
          style={{ width: '100%' }}
        />
      </div>

      {/* Sleep score rating details */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: 'var(--bg-app)', borderRadius: '12px', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>Sleep Rating:</span>
        <span style={{ fontWeight: 800, color: rating.color }}>{rating.label}</span>
      </div>

      {/* Stacked stage bar chart */}
      <div className="sleep-stage-bar-wrapper">
        <h3 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.5rem' }}>Stage Breakdown (Click for details)</h3>
        <div className="sleep-stacked-bar">
          {stages.map((stage) => (
            <div 
              key={stage.name} 
              className={`sleep-bar-segment ${activeStage === stage.name ? 'active' : ''}`}
              style={{ width: `${stage.percentage}%`, backgroundColor: stage.color }}
              onClick={() => handleStageClick(stage)}
              title={`${stage.name}: ${stage.hours} hrs`}
            ></div>
          ))}
        </div>

        {/* Stage Legend */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
          {stages.map((stage) => (
            <div 
              key={stage.name} 
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
              onClick={() => handleStageClick(stage)}
            >
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: stage.color }}></span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: activeStage === stage.name ? 'var(--text-main)' : 'var(--text-muted)' }}>{stage.name} ({stage.hours}h)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic stage detail advice display */}
      {activeStage && (
        <div className="sleep-stage-detail-box" style={{ marginTop: '1.25rem', padding: '1rem', background: 'var(--bg-app)', borderRadius: '12px', borderLeft: `4px solid ${stages.find(s => s.name === activeStage).color}`, animation: 'slide-down 0.3s ease-out' }}>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.25rem' }}>{activeStage} Analysis</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4', fontWeight: 500 }}>
            {stages.find(s => s.name === activeStage).desc}
          </p>
        </div>
      )}
    </div>
  );
}
