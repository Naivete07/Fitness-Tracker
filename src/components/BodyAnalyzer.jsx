import React, { useState } from 'react';
import { playClick } from '../utils/audio';

export default function BodyAnalyzer({
  bodyStats,
  userAge,
  setUserAge,
  userGender,
  setUserGender,
  userHeight,
  setUserHeight,
  userWeight,
  setUserWeight,
  userSleep,
  setUserSleep,
  userStress,
  setUserStress,
  bmrValue,
  setBmrValue
}) {
  const [showReport, setShowReport] = useState(!!bodyStats);

  const triggerAnalyzeBtn = (e) => {
    e.preventDefault();
    playClick();
    setShowReport(true);
  };

  return (
    <div className="card card-analyzer">
      <div className="card-header">
        <h2 className="card-title">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--color-success)" strokeWidth="2.5" fill="none"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          Body Condition & Macros Analyzer
        </h2>
      </div>

      <form className="health-form" onSubmit={triggerAnalyzeBtn}>
        <div className="form-group">
          <label className="form-label" htmlFor="dashboard-analyzer-age-slider">Age: {userAge} yrs</label>
          <input 
            id="dashboard-analyzer-age-slider"
            type="range" 
            min="12" 
            max="90" 
            value={userAge} 
            onChange={(e) => setUserAge(parseInt(e.target.value))} 
            className="slider-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="dashboard-analyzer-gender">Gender</label>
          <select 
            id="dashboard-analyzer-gender"
            className="form-input" 
            value={userGender} 
            onChange={(e) => setUserGender(e.target.value)}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="dashboard-analyzer-height-slider">Height: {userHeight} cm</label>
          <input 
            id="dashboard-analyzer-height-slider"
            type="range" 
            min="120" 
            max="220" 
            value={userHeight} 
            onChange={(e) => setUserHeight(parseInt(e.target.value))} 
            className="slider-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="dashboard-analyzer-weight-slider">Weight: {userWeight} kg</label>
          <input 
            id="dashboard-analyzer-weight-slider"
            type="range" 
            min="30" 
            max="150" 
            value={userWeight} 
            onChange={(e) => setUserWeight(parseInt(e.target.value))} 
            className="slider-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="dashboard-analyzer-sleep-slider">Sleep Hours: {userSleep} hrs</label>
          <input 
            id="dashboard-analyzer-sleep-slider"
            type="range" 
            min="4" 
            max="12" 
            step="0.5"
            value={userSleep} 
            onChange={(e) => setUserSleep(parseFloat(e.target.value))} 
            className="slider-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="dashboard-analyzer-stress">Stress Level</label>
          <select 
            id="dashboard-analyzer-stress"
            className="form-input" 
            value={userStress} 
            onChange={(e) => setUserStress(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="moderate">Moderate</option>
            <option value="high">High</option>
          </select>
        </div>

        {!showReport && (
          <div className="form-group-full">
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'var(--grad-sleep)' }}>
              ⚡ Calculate & Analyze Body Health
            </button>
          </div>
        )}
      </form>

      {showReport && bodyStats && (
        <div className="analysis-report">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>Condition Rating:</span>
            <span className={`health-status-badge badge-${bodyStats.ratingClass}`}>{bodyStats.overallRating}</span>
          </div>

          <div className="report-grid">
            <div className="report-metric">
              <div className="report-metric-title">BMI Index</div>
              <div className="report-metric-value">{bodyStats.bmi}</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700 }} className={`text-${bodyStats.bmiClass}`}>{bodyStats.bmiStatus}</div>
            </div>
            <div className="report-metric">
              <div className="report-metric-title">BMR Output</div>
              <div className="report-metric-value">{bodyStats.bmr?.toLocaleString() || 1650} kcal</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Basal Metabolic Needs</div>
            </div>
          </div>

          {/* Macronutrients display */}
          <div className="macros-breakdown-card" style={{ marginBottom: '1.5rem', background: 'var(--bg-app)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Daily Macronutrients (Target: {bodyStats.bmr} kcal)</h3>
            <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  <span>Carbohydrates (50%)</span>
                  <span>{bodyStats.carbsG}g</span>
                </div>
                <div className="macro-bar-container"><div className="macro-bar carbs" style={{ width: '50%' }}></div></div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  <span>Protein (25%)</span>
                  <span>{bodyStats.proteinG}g</span>
                </div>
                <div className="macro-bar-container"><div className="macro-bar protein" style={{ width: '25%' }}></div></div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  <span>Fats (25%)</span>
                  <span>{bodyStats.fatG}g</span>
                </div>
                <div className="macro-bar-container"><div className="macro-bar fats" style={{ width: '25%' }}></div></div>
              </div>
            </div>
          </div>

          {bodyStats.tips && (
            <div className="health-tips-container">
              <h3 className="health-tips-title">💡 Personalized Lifestyle Strategy:</h3>
              <div>
                {bodyStats.tips.map((tip, index) => (
                  <div className="health-tip-item" key={index}>
                    <span className="health-tip-bullet">•</span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
