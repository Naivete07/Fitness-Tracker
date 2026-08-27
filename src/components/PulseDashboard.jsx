import React from 'react';
import { Play, ChevronRight, Flame, Hourglass, Footprints } from 'lucide-react';
import { playClick } from '../utils/audio';

export default function PulseDashboard({
  dailySteps,
  stepGoal,
  calories,
  activeMinutes,
  completedWorkouts,
  onStartWorkoutClick,
  onNavClick,
  profileName,
  profileAvatar
}) {
  // Calculations for activity progress rings
  // 1. Calories (Target 2000 kcal)
  const calPercent = Math.min(100, Math.round((calories / 2000) * 100));
  const calOffset = 144 - (calPercent / 100) * 144;

  // 2. Steps (Target stepGoal)
  const stepPercent = Math.min(100, Math.round((dailySteps / stepGoal) * 100));
  const stepOffset = 144 - (stepPercent / 100) * 144;

  // 3. Active Minutes (Target 60 mins)
  const minPercent = Math.min(100, Math.round((activeMinutes / 60) * 100));
  const minOffset = 144 - (minPercent / 100) * 144;

  // Last completed workout
  const latestWorkout = completedWorkouts && completedWorkouts.length > 0 
    ? completedWorkouts[0] 
    : { name: 'Upper Body Power', duration: '45m', calories: 328, when: 'YESTERDAY', type: 'Strength' };

  return (
    <div className="card card-pulse-dashboard" style={{ gridColumn: 'span 2', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h2 className="phone-welcome-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            Welcome back, <span style={{ color: '#a3e635' }}>{profileName || 'Sarah'}!</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 500 }}>
            Ready to crush your goals today? Let's make it count.
          </p>
        </div>
        <div 
          className="phone-avatar" 
          style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '50%', 
            border: '2px solid var(--border-color)',
            background: 'rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            userSelect: 'none'
          }}
          title={profileName || 'Sarah'}
        >
          {profileAvatar || '⚡'}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {/* Left Column: Rings & Action */}
        <div>
          <div className="phone-section-header">
            <span className="phone-section-title" style={{ fontSize: '1.05rem' }}>Today's Activity</span>
            <span className="phone-section-link" onClick={() => onNavClick('analysis')}>DETAILS &gt;</span>
          </div>

          {/* Activity Rings Row */}
          <div className="phone-activity-row" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
            {/* Calories Ring */}
            <div className="phone-stat-ring-card" style={{ padding: '1.25rem 1rem' }}>
              <div className="ring-small-wrapper" style={{ width: '64px', height: '64px' }}>
                <svg className="ring-small-svg">
                  <circle className="ring-small-bg" cx="32" cy="32" r="27" style={{ strokeWidth: 5.5 }} />
                  <circle 
                    className="ring-small-progress" 
                    cx="32" 
                    cy="32" 
                    r="27" 
                    style={{ 
                      stroke: 'url(#gradient-calories-web)',
                      strokeDasharray: 170, // 2 * PI * 27 = 170
                      strokeDashoffset: 170 - (calPercent / 100) * 170,
                      strokeWidth: 5.5
                    }} 
                  />
                </svg>
                <div className="ring-small-icon" style={{ fontSize: '15px' }}><Flame size={18} style={{ color: '#ec4899' }} /></div>
              </div>
              <span className="phone-ring-val" style={{ fontSize: '1rem' }}>{calories}</span>
              <span className="phone-ring-lbl">KCAL</span>
            </div>

            {/* Steps Ring */}
            <div className="phone-stat-ring-card" style={{ padding: '1.25rem 1rem' }}>
              <div className="ring-small-wrapper" style={{ width: '64px', height: '64px' }}>
                <svg className="ring-small-svg">
                  <circle className="ring-small-bg" cx="32" cy="32" r="27" style={{ strokeWidth: 5.5 }} />
                  <circle 
                    className="ring-small-progress" 
                    cx="32" 
                    cy="32" 
                    r="27" 
                    style={{ 
                      stroke: 'url(#gradient-steps-web)',
                      strokeDasharray: 170,
                      strokeDashoffset: 170 - (stepPercent / 100) * 170,
                      strokeWidth: 5.5
                    }} 
                  />
                </svg>
                <div className="ring-small-icon" style={{ fontSize: '15px' }}><Footprints size={18} style={{ color: '#10b981' }} /></div>
              </div>
              <span className="phone-ring-val" style={{ fontSize: '1rem' }}>{dailySteps.toLocaleString()}</span>
              <span className="phone-ring-lbl">STEPS</span>
            </div>

            {/* Active Time Ring */}
            <div className="phone-stat-ring-card" style={{ padding: '1.25rem 1rem' }}>
              <div className="ring-small-wrapper" style={{ width: '64px', height: '64px' }}>
                <svg className="ring-small-svg">
                  <circle className="ring-small-bg" cx="32" cy="32" r="27" style={{ strokeWidth: 5.5 }} />
                  <circle 
                    className="ring-small-progress" 
                    cx="32" 
                    cy="32" 
                    r="27" 
                    style={{ 
                      stroke: 'url(#gradient-active-web)',
                      strokeDasharray: 170,
                      strokeDashoffset: 170 - (minPercent / 100) * 170,
                      strokeWidth: 5.5
                    }} 
                  />
                </svg>
                <div className="ring-small-icon" style={{ fontSize: '15px' }}><Hourglass size={18} style={{ color: '#a3e635' }} /></div>
              </div>
              <span className="phone-ring-val" style={{ fontSize: '1rem' }}>{activeMinutes}</span>
              <span className="phone-ring-lbl">MINS</span>
            </div>
          </div>

          {/* Start Workout Action */}
          <button className="btn btn-primary" onClick={onStartWorkoutClick} style={{ width: '100%', justifyContent: 'center', height: '50px', borderRadius: '16px' }}>
            <Play size={16} fill="currentColor" />
            <span>START NEW WORKOUT</span>
          </button>
        </div>

        {/* Right Column: Recent Workout & Tips */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="phone-section-header" style={{ marginBottom: '0.5rem' }}>
            <span className="phone-section-title" style={{ fontSize: '1.05rem' }}>Recent Workout</span>
          </div>

          {/* Recent Workout Card */}
          <div className="phone-recent-card" onClick={() => onNavClick('workout')} style={{ margin: 0, padding: '1.25rem' }}>
            <div className="phone-recent-card-left">
              <div className="phone-workout-details">
                <div className="phone-workout-badges">
                  <span className="phone-badge gray" style={{ fontSize: '8px' }}>{latestWorkout.when}</span>
                  <span className="phone-badge green" style={{ fontSize: '8px' }}>{latestWorkout.type.toUpperCase()}</span>
                </div>
                <span className="phone-workout-name" style={{ fontSize: '1.05rem', margin: '4px 0' }}>{latestWorkout.name}</span>
                <div className="phone-workout-substats" style={{ fontSize: '0.8rem' }}>
                  <span>⏱️ {latestWorkout.duration}</span>
                  <span>🔥 {latestWorkout.calories} kcal</span>
                </div>
              </div>
            </div>
            <div className="phone-arrow-icon">
              <ChevronRight size={20} />
            </div>
          </div>

          {/* Tip Box */}
          <div className="phone-tip-card" style={{ flexGrow: 1, margin: 0, padding: '1.25rem' }}>
            <span className="phone-tip-bulb" style={{ fontSize: '24px' }}>💡</span>
            <div className="phone-tip-content">
              <span className="phone-tip-title" style={{ fontSize: '0.9rem' }}>Recovery is key</span>
              <span className="phone-tip-text" style={{ fontSize: '0.8rem' }}>
                Don't forget to stretch after intense strength sessions to reduce muscle soreness and improve flexibility.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SVG gradients loaded globally in phone scope */}
      <svg style={{ width: 0, height: 0, position: 'absolute' }}>
        <defs>
          <linearGradient id="gradient-calories-web" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="gradient-steps-web" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="gradient-active-web" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
