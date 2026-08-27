import React from 'react';
import { ArrowUpRight, Zap, Target, BarChart2 } from 'lucide-react';

export default function PulseAnalysis({
  pulseScore = 84,
  prevPulseScore = 82,
  targetPulseScore = 90,
  trendPulseScore = 2,
  enduranceScore = 68,
  recoveryScore = 92,
  cardioLoad = 75,
  muscleStrain = 45,
  flexibility = 20,
  onAddLissWorkout
}) {
  const scorePercent = pulseScore;
  const scoreOffset = 377 - (scorePercent / 100) * 377;

  return (
    <div className="card card-pulse-analysis" style={{ width: '100%', padding: '2.25rem' }}>
      
      {/* Title Header */}
      <div className="card-header" style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <h2 className="card-title" style={{ fontSize: '1.65rem' }}>
          <BarChart2 size={24} style={{ color: '#a3e635' }} />
          Performance Analysis
        </h2>
        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)' }}>
          Your Pulse Score Index
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
        
        {/* Left Section: Score & Metrics & Sliders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Gauge and Capsules Row */}
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Pulse Score Gauge */}
            <div className="pulse-gauge-container" style={{ margin: 0 }}>
              <div className="pulse-ring-wrapper" style={{ width: '150px', height: '150px' }}>
                <svg className="pulse-ring-svg">
                  <circle className="pulse-ring-bg" cx="75" cy="75" r="66" style={{ strokeWidth: 12 }} />
                  <circle 
                    className="pulse-ring-progress" 
                    cx="75" 
                    cy="75" 
                    r="66" 
                    style={{ 
                      strokeDasharray: 414.6, // 2 * PI * 66 = 414.6
                      strokeDashoffset: 414.6 - (scorePercent / 100) * 414.6,
                      strokeWidth: 12
                    }} 
                  />
                </svg>
                <div className="pulse-ring-text">
                  <div className="pulse-score-num" style={{ fontSize: '2.5rem' }}>{pulseScore}</div>
                  <div className="pulse-score-lbl" style={{ fontSize: '0.7rem' }}>TOP 15%</div>
                </div>
              </div>
            </div>

            {/* Metrics Caps Column */}
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="pulse-metrics-row" style={{ display: 'flex', gap: '8px', marginBottom: 0 }}>
                <div className="pulse-metric-box" style={{ flex: 1 }}>
                  <div className="pulse-metric-lbl">PREV</div>
                  <div className="pulse-metric-val">{prevPulseScore}</div>
                </div>
                <div className="pulse-metric-box" style={{ flex: 1 }}>
                  <div className="pulse-metric-lbl">TARGET</div>
                  <div className="pulse-metric-val">{targetPulseScore}</div>
                </div>
                <div className="pulse-metric-box" style={{ flex: 1 }}>
                  <div className="pulse-metric-lbl">TREND</div>
                  <div className="pulse-metric-val green" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
                    <span>+{trendPulseScore}</span>
                    <ArrowUpRight size={12} strokeWidth={3} />
                  </div>
                </div>
              </div>

              {/* Endurance & Recovery Sliders */}
              <div className="pulse-double-slider" style={{ display: 'flex', gap: '8px', marginBottom: 0 }}>
                <div className="pulse-slider-box" style={{ flex: 1 }}>
                  <div className="pulse-sbox-head">
                    <span>Endurance</span>
                    <span className="val">{enduranceScore}/100</span>
                  </div>
                  <div className="pulse-sbox-bar-bg">
                    <div className="pulse-sbox-bar-fg" style={{ width: `${enduranceScore}%` }}></div>
                  </div>
                </div>
                <div className="pulse-slider-box" style={{ flex: 1 }}>
                  <div className="pulse-sbox-head">
                    <span>Recovery</span>
                    <span className="val">{recoveryScore}/100</span>
                  </div>
                  <div className="pulse-sbox-bar-bg">
                    <div className="pulse-sbox-bar-fg" style={{ width: `${recoveryScore}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cardio Load Score Breakdown in 3 responsive columns */}
          <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '1.25rem', color: '#f8fafc' }}>
              Condition Score Breakdown
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1.5rem' }}>
              {/* Cardio Load */}
              <div className="pulse-breakdown-item" style={{ marginBottom: 0 }}>
                <div className="pulse-bitem-meta">
                  <span className="pulse-bitem-lbl"><Zap size={12} /> Cardio Load</span>
                  <span className="pulse-bitem-status green">Optimal</span>
                </div>
                <div className="pulse-bitem-progress-bg">
                  <div className="pulse-bitem-progress-fg" style={{ width: `${cardioLoad}%`, backgroundColor: '#10b981' }}></div>
                </div>
              </div>

              {/* Muscle Strain */}
              <div className="pulse-breakdown-item" style={{ marginBottom: 0 }}>
                <div className="pulse-bitem-meta">
                  <span className="pulse-bitem-lbl"><Target size={12} /> Muscle Strain</span>
                  <span className="pulse-bitem-status yellow">Moderate</span>
                </div>
                <div className="pulse-bitem-progress-bg">
                  <div className="pulse-bitem-progress-fg" style={{ width: `${muscleStrain}%`, backgroundColor: '#f59e0b' }}></div>
                </div>
              </div>

              {/* Flexibility */}
              <div className="pulse-breakdown-item" style={{ marginBottom: 0 }}>
                <div className="pulse-bitem-meta">
                  <span className="pulse-bitem-lbl">⚖️ Flexibility</span>
                  <span className="pulse-bitem-status red">Needs Work</span>
                </div>
                <div className="pulse-bitem-progress-bg">
                  <div className="pulse-bitem-progress-fg" style={{ width: `${flexibility}%`, backgroundColor: '#ef4444' }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Section: Spline chart & AI insights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Weekly Trends Line Graph (Desktop Expanded) */}
          <div className="pulse-trends-chart" style={{ padding: '1.5rem', margin: 0 }}>
            <div className="chart-stats-header">
              <span className="chart-header-title">Strength Index Trend</span>
              <span className="chart-header-value" style={{ color: '#a3e635', fontSize: '1.15rem' }}>High Level</span>
            </div>
            
            {/* Expanded SVG spline path */}
            <svg className="svg-trend-canvas" viewBox="0 0 450 120" style={{ height: '120px' }}>
              <defs>
                <linearGradient id="chart-fill-grad-web" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a3e635" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="30" x2="450" y2="30" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
              <line x1="0" y1="70" x2="450" y2="70" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
              <line x1="0" y1="110" x2="450" y2="110" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />

              <path 
                d="M 10 95 C 100 98, 120 30, 200 60 C 270 85, 340 15, 440 35" 
                fill="none" 
                stroke="#a3e635" 
                strokeWidth="4" 
                strokeLinecap="round"
              />
              <path 
                d="M 10 95 C 100 98, 120 30, 200 60 C 270 85, 340 15, 440 35 L 440 120 L 10 120 Z" 
                fill="url(#chart-fill-grad-web)" 
              />

              <circle cx="10" cy="95" r="5" fill="#0b0e14" stroke="#a3e635" strokeWidth="2.5" />
              <circle cx="150" cy="50" r="5" fill="#0b0e14" stroke="#a3e635" strokeWidth="2.5" />
              <circle cx="290" cy="72" r="5" fill="#0b0e14" stroke="#a3e635" strokeWidth="2.5" />
              <circle cx="440" cy="35" r="5" fill="#0b0e14" stroke="#a3e635" strokeWidth="2.5" />
            </svg>
            <div className="chart-labels-row">
              <span className="chart-tick-label">MON</span>
              <span className="chart-tick-label">WED</span>
              <span className="chart-tick-label">FRI</span>
              <span className="chart-tick-label">SUN</span>
            </div>
          </div>

          {/* AI Insight Card */}
          <div className="pulse-insight-card" style={{ flexGrow: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="pulse-insight-header" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span>✦</span>
                <span>AI Insights: Endurance Focus</span>
              </div>
              <div className="pulse-insight-body" style={{ fontSize: '0.8rem', lineHeight: '1.5' }}>
                Your endurance score dipped slightly this week. To improve, try adding one low-intensity steady state (LISS) session of 45+ minutes to your weekend routine. Your recovery is optimal, so your body can handle the extra volume.
              </div>
            </div>
            <button className="btn btn-primary" onClick={onAddLissWorkout} style={{ marginTop: '1.5rem', width: '100%', height: '40px', fontSize: '0.85rem', borderRadius: '12px' }}>
              <span>ADD LISS WORKOUT (+300 kcal, +5k steps)</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
