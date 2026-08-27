import React from 'react';
import { playClick } from '../utils/audio';

export default function WaterLogger({ waterIntake, setWaterIntake }) {
  const target = 2000; // 2000ml (8 glasses of 250ml)
  const glasses = Math.min(Math.floor(waterIntake / 250), 8);

  const handleGlassClick = (index) => {
    playClick();
    // If user clicks a glass, we can fill up to that glass or toggle it
    const newIntake = (index + 1) * 250;
    setWaterIntake(newIntake);
  };

  const adjustWater = (amount) => {
    playClick();
    setWaterIntake(prev => Math.max(0, prev + amount));
  };

  return (
    <div className="card card-water">
      <div className="card-header">
        <h2 className="card-title">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--color-primary)" stroke-width="2.5" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          Water Hydration Logger
        </h2>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>Target: {target} ml</span>
      </div>

      <div className="water-display-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem 0' }}>
        <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)' }}>
          {waterIntake} <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-muted)' }}>/ {target} ml</span>
        </div>
        
        {/* Row of visual cup models */}
        <div className="glasses-grid">
          {[...Array(8)].map((_, i) => {
            const isFilled = i < glasses;
            const partialFill = i === glasses && waterIntake % 250 !== 0;
            const fillHeight = isFilled ? 100 : (partialFill ? ((waterIntake % 250) / 250) * 100 : 0);

            return (
              <div key={i} className="glass-cup-container" onClick={() => handleGlassClick(i)}>
                <div className="glass-cup">
                  <div className="glass-cup-fill" style={{ height: `${fillHeight}%` }}>
                    {fillHeight > 0 && <div className="water-wave"></div>}
                  </div>
                </div>
                <div className="glass-cup-label">{i + 1}</div>
              </div>
            );
          })}
        </div>

        {/* Micro adjustments */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', width: '100%' }}>
          <button className="btn btn-outline" onClick={() => adjustWater(-100)} style={{ flex: 1, justifyContent: 'center' }}>-100 ml</button>
          <button className="btn btn-outline" onClick={() => adjustWater(100)} style={{ flex: 1, justifyContent: 'center' }}>+100 ml</button>
          <button className="btn btn-primary" onClick={() => adjustWater(250)} style={{ flex: 1, justifyContent: 'center', background: 'var(--grad-steps)' }}>+250 ml (Cup)</button>
        </div>
      </div>
    </div>
  );
}
