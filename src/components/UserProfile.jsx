import React, { useState } from 'react';
import { 
  User, Award, Shield, Trash2, Camera, Check, 
  Cloud, Sparkles, TrendingUp, Heart, Activity, HardDrive 
} from 'lucide-react';
import { playClick, playChime } from '../utils/audio';

export default function UserProfile({
  profileName,
  setProfileName,
  profileAvatar,
  setProfileAvatar,
  profileGoal,
  setProfileGoal,
  profileActivity,
  setProfileActivity,
  profileTheme,
  setProfileTheme,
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
  bodyStats,
  setBodyStats,
  dailySteps,
  stepGoal,
  waterIntake,
  completedWorkouts,
  theme
}) {
  // Local edit states for immediate typing, then sync on change/blur
  const [nameVal, setNameVal] = useState(profileName || 'Alex Rivera');
  const [avatarVal, setAvatarVal] = useState(profileAvatar || '⚡');
  const [goalVal, setGoalVal] = useState(profileGoal || 'Strength & Muscle');
  const [activityVal, setActivityVal] = useState(profileActivity || 'Moderately Active');
  



  const avatarsList = ['⚡', '🏃‍♂️', '🏋️‍♀️', '🧘‍♀️', '🚴', '🏆', '🦁', '🌟', '🦾', '🔥'];
  const gradientsList = [
    { id: 'grad-orange', name: 'Sunset Glow', class: 'grad-orange-bg' },
    { id: 'grad-blue', name: 'Cyber Wave', class: 'grad-blue-bg' },
    { id: 'grad-purple', name: 'Cosmic Mist', class: 'grad-purple-bg' },
    { id: 'grad-green', name: 'Bio Pulse', class: 'grad-green-bg' }
  ];



  const handleNameChange = (val) => {
    setNameVal(val);
    setProfileName(val);
  };

  const handleGoalChange = (val) => {
    setGoalVal(val);
    setProfileGoal(val);
  };

  const handleActivityChange = (val) => {
    setActivityVal(val);
    setProfileActivity(val);
  };

  const handleAvatarChange = (avatar) => {
    playClick();
    setAvatarVal(avatar);
    setProfileAvatar(avatar);
  };

  const handleBgChange = (bgId) => {
    playClick();
    setProfileTheme(bgId);
  };



  // Simulated quick actions
  const triggerBackup = () => {
    playChime();
    alert("☁️ Cloud Sync Completed!\nYour data is safely backed up to Aura servers.");
  };

  const triggerReset = () => {
    playClick();
    const conf = window.confirm("⚠️ Are you sure you want to clear your local fitness cache? All daily logs will be reset.");
    if (conf) {
      localStorage.removeItem('aurafit_state_react');
      window.location.reload();
    }
  };

  // Badge active status checking
  const badgeStepChamp = dailySteps >= stepGoal;
  const badgeHydration = waterIntake >= 2000;
  const badgeWorkoutCount = completedWorkouts.length > 0;
  const badgeZen = userStress === 'low' && userSleep >= 7.5;

  const currentGradientObj = gradientsList.find(g => g.id === profileTheme) || gradientsList[0];

  return (
    <div className="profile-dashboard-layout" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', width: '100%' }}>
      
      {/* Profile Top Row - Hero Card & Premium Pass */}
      <div className="profile-hero-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Profile Card & Avatar Selection */}
        <div className="card glass-card profile-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', position: 'relative', overflow: 'hidden' }}>
          <div className="glow-effect" style={{ position: 'absolute', top: '-20%', left: '-20%', width: '140%', height: '140%', background: 'radial-gradient(circle, rgba(163, 230, 53, 0.08) 0%, transparent 60%)', pointerEvents: 'none' }}></div>
          
          <div className={`avatar-display-circle ${currentGradientObj.class}`} style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3.5rem',
            position: 'relative',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.25)',
            border: '3px solid rgba(255, 255, 255, 0.1)',
            transition: 'transform 0.3s ease'
          }}>
            {avatarVal}
            <div style={{ position: 'absolute', bottom: '0', right: '0', background: '#a3e635', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', border: '2.5px solid var(--bg-card)', cursor: 'pointer' }}>
              <Camera size={14} style={{ color: '#0b0e14' }} />
            </div>
          </div>

          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <h3 style={{ fontSize: '1.65rem', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              {nameVal}
              <Shield size={16} style={{ color: '#a3e635' }} title="Verified Aura Member" />
            </h3>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', tracking: '0.1em', fontWeight: 700, color: 'var(--color-success)' }}>
              Aura Premium Athlete
            </span>
          </div>

          {/* Quick Avatar Customizer */}
          <div style={{ width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.65rem', textTransform: 'uppercase' }}>Select Icon Avatar</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              {avatarsList.map(av => (
                <button 
                  key={av} 
                  className={`avatar-choice-btn ${avatarVal === av ? 'active' : ''}`}
                  onClick={() => handleAvatarChange(av)}
                  style={{
                    fontSize: '1.15rem',
                    background: avatarVal === av ? 'rgba(163, 230, 53, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                    border: avatarVal === av ? '1px solid #a3e635' : '1px solid var(--border-color)',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {av}
                </button>
              ))}
            </div>

            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.65rem', textTransform: 'uppercase' }}>Select Card theme</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {gradientsList.map(grad => (
                <button 
                  key={grad.id}
                  onClick={() => handleBgChange(grad.id)}
                  style={{
                    flex: 1,
                    height: '28px',
                    border: profileTheme === grad.id ? '2px solid #fff' : '1px solid transparent',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    outline: 'none',
                    boxShadow: profileTheme === grad.id ? '0 0 10px rgba(255,255,255,0.2)' : 'none'
                  }}
                  className={grad.class}
                  title={grad.name}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Aura Fit Pass Widget */}
        <div className={`card premium-membership-card ${currentGradientObj.class}`} style={{
          position: 'relative',
          padding: '2.25rem',
          borderRadius: '24px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '260px',
          color: '#fff',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.35)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          transition: 'all 0.4s ease'
        }}>
          {/* Card overlay shine */}
          <div className="card-shine" style={{ position: 'absolute', top: '0', left: '0', right: '0', bottom: '0', background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 50%, rgba(0, 0, 0, 0.2) 100%)', pointerEvents: 'none', zIndex: 1 }}></div>
          
          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 2 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.25rem' }}>
                <Sparkles size={20} style={{ color: '#fff', filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.6))' }} />
                <span style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '0.15em', fontFamily: 'var(--font-display)' }}>AURAFIT PASS</span>
              </div>
              <span style={{ fontSize: '0.7rem', opacity: 0.8, letterSpacing: '0.05em' }}>PREMIUM CLUB MEMBERSHIP</span>
            </div>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: '30px', fontSize: '0.65rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.2)' }}>
              🔥 ELITE LVL 12
            </div>
          </div>

          <div style={{ zIndex: 2, margin: '2rem 0 1.5rem 0' }}>
            <span style={{ fontSize: '0.6rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.25rem' }}>Card Holder</span>
            <h4 style={{ fontSize: '1.45rem', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '0.02em', textShadow: '0 2px 4px rgba(0,0,0,0.15)' }}>{nameVal.toUpperCase()}</h4>
          </div>

          <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 2, borderTop: '1px solid rgba(255, 255, 255, 0.15)', paddingTop: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.55rem', opacity: 0.7, textTransform: 'uppercase', display: 'block' }}>Primary Target</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{goalVal}</span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.55rem', opacity: 0.7, textTransform: 'uppercase', display: 'block' }}>Daily Step Goal</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{stepGoal.toLocaleString()} steps</span>
            </div>
            
            {/* Fake QR barcode mockup */}
            <div style={{ display: 'flex', gap: '2px', background: '#fff', padding: '4px', borderRadius: '4px', height: '32px', alignItems: 'center' }}>
              <div style={{ width: '2px', height: '24px', background: '#000' }}></div>
              <div style={{ width: '4px', height: '24px', background: '#000' }}></div>
              <div style={{ width: '1px', height: '24px', background: '#000' }}></div>
              <div style={{ width: '3px', height: '24px', background: '#000' }}></div>
              <div style={{ width: '2px', height: '24px', background: '#000' }}></div>
              <div style={{ width: '4px', height: '24px', background: '#000' }}></div>
              <div style={{ width: '1px', height: '24px', background: '#000' }}></div>
            </div>
          </div>
        </div>

      </div>

      {/* Profile Form Details - Grid */}
      <div className="profile-details-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '2rem' }}>
        
        {/* Column 1: Basic Customizations */}
        <div className="card glass-card" style={{ padding: '2rem' }}>
          <div className="card-header" style={{ marginBottom: '1.5rem' }}>
            <h3 className="card-title">
              <User size={18} style={{ color: '#a3e635' }} />
              Personalize Profile
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="profile-display-name">Display Name</label>
              <input 
                id="profile-display-name"
                type="text" 
                className="form-input" 
                value={nameVal} 
                onChange={(e) => handleNameChange(e.target.value)} 
                placeholder="Enter display name"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-fitness-goal">Primary Fitness Target</label>
              <select 
                id="profile-fitness-goal"
                className="form-input" 
                value={goalVal} 
                onChange={(e) => handleGoalChange(e.target.value)}
              >
                <option value="Weight Loss">Weight Loss (Fat Shred)</option>
                <option value="Strength & Muscle">Strength & Muscle Gain</option>
                <option value="Endurance Cardio">Cardio & Stamina</option>
                <option value="Active Longevity">General Active Longevity</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-activity-level">Activity Level</label>
              <select 
                id="profile-activity-level"
                className="form-input" 
                value={activityVal} 
                onChange={(e) => handleActivityChange(e.target.value)}
              >
                <option value="Sedentary">Sedentary (Office Work / Low Movement)</option>
                <option value="Lightly Active">Lightly Active (Casual Walks / Occasional Training)</option>
                <option value="Moderately Active">Moderately Active (Daily Movement / 3-4 Workouts/wk)</option>
                <option value="Very Active">Very Active (Heavy training / Athlete status)</option>
              </select>
            </div>
            
            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(163, 230, 53, 0.04)', borderRadius: '12px', border: '1px solid rgba(163, 230, 53, 0.12)', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Activity size={24} style={{ color: '#a3e635' }} />
                <div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, display: 'block' }}>Activity Level Influence</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>We use your activity level to dynamically evaluate recommended sports & daily calorie limits.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Physical & Health Metrics */}
        <div className="card glass-card" style={{ padding: '2rem' }}>
          <div className="card-header" style={{ marginBottom: '1.5rem' }}>
            <h3 className="card-title">
              <TrendingUp size={18} style={{ color: '#a3e635' }} />
              Physical & Health Metrics
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="profile-gender">Gender</label>
                <select 
                  id="profile-gender"
                  className="form-input" 
                  value={userGender} 
                  onChange={(e) => setUserGender(e.target.value)}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="profile-age-slider">Age: {userAge} yrs</label>
                <input 
                  id="profile-age-slider"
                  type="range" 
                  min="12" 
                  max="90" 
                  value={userAge} 
                  onChange={(e) => setUserAge(parseInt(e.target.value))} 
                  className="slider-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-height-slider">Height: {userHeight} cm</label>
              <input 
                id="profile-height-slider"
                type="range" 
                min="120" 
                max="220" 
                value={userHeight} 
                onChange={(e) => setUserHeight(parseInt(e.target.value))} 
                className="slider-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-weight-slider">Weight: {userWeight} kg</label>
              <input 
                id="profile-weight-slider"
                type="range" 
                min="30" 
                max="150" 
                value={userWeight} 
                onChange={(e) => setUserWeight(parseInt(e.target.value))} 
                className="slider-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-sleep-slider">Avg Daily Sleep: {userSleep} hrs</label>
              <input 
                id="profile-sleep-slider"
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
              <label className="form-label" htmlFor="profile-stress">Stress Level</label>
              <select 
                id="profile-stress"
                className="form-input" 
                value={userStress} 
                onChange={(e) => setUserStress(e.target.value)}
              >
                <option value="low">Low (Chill & Meditative)</option>
                <option value="moderate">Moderate (Standard workload)</option>
                <option value="high">High (High Pressure / Low recovery)</option>
              </select>
            </div>
          </div>
        </div>

      </div>

      {/* Health Badges / Achievements Section */}
      <div className="card glass-card" style={{ padding: '2rem' }}>
        <div className="card-header" style={{ marginBottom: '1.5rem' }}>
          <h3 className="card-title">
            <Award size={18} style={{ color: '#a3e635' }} />
            Earned Achievement Badges
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
          
          {/* Badge 1: Step Streak */}
          <div style={{
            padding: '1.25rem',
            background: badgeStepChamp ? 'rgba(163, 230, 53, 0.08)' : 'rgba(255, 255, 255, 0.02)',
            border: badgeStepChamp ? '1px solid rgba(163, 230, 53, 0.25)' : '1px solid var(--border-color)',
            borderRadius: '16px',
            textAlign: 'center',
            opacity: badgeStepChamp ? 1 : 0.45,
            transition: 'all 0.3s ease'
          }} className="badge-hover-card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', filter: badgeStepChamp ? 'drop-shadow(0 0 10px rgba(163, 230, 53, 0.4))' : 'none' }}>🏆</div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.25rem' }}>Step Champion</h4>
            <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>Hit your target step goal for today</p>
          </div>

          {/* Badge 2: Hydration Master */}
          <div style={{
            padding: '1.25rem',
            background: badgeHydration ? 'rgba(37, 99, 235, 0.08)' : 'rgba(255, 255, 255, 0.02)',
            border: badgeHydration ? '1px solid rgba(37, 99, 235, 0.25)' : '1px solid var(--border-color)',
            borderRadius: '16px',
            textAlign: 'center',
            opacity: badgeHydration ? 1 : 0.45,
            transition: 'all 0.3s ease'
          }} className="badge-hover-card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', filter: badgeHydration ? 'drop-shadow(0 0 10px rgba(37, 99, 235, 0.4))' : 'none' }}>💧</div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.25rem' }}>Hydration Hero</h4>
            <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>Drank more than 2,000 ml water</p>
          </div>

          {/* Badge 3: Active Workout logged */}
          <div style={{
            padding: '1.25rem',
            background: badgeWorkoutCount ? 'rgba(249, 115, 22, 0.08)' : 'rgba(255, 255, 255, 0.02)',
            border: badgeWorkoutCount ? '1px solid rgba(249, 115, 22, 0.25)' : '1px solid var(--border-color)',
            borderRadius: '16px',
            textAlign: 'center',
            opacity: badgeWorkoutCount ? 1 : 0.45,
            transition: 'all 0.3s ease'
          }} className="badge-hover-card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', filter: badgeWorkoutCount ? 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.4))' : 'none' }}>⚡</div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.25rem' }}>Active Spark</h4>
            <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>Logged an active workout training</p>
          </div>

          {/* Badge 4: Zen Master */}
          <div style={{
            padding: '1.25rem',
            background: badgeZen ? 'rgba(168, 85, 247, 0.08)' : 'rgba(255, 255, 255, 0.02)',
            border: badgeZen ? '1px solid rgba(168, 85, 247, 0.25)' : '1px solid var(--border-color)',
            borderRadius: '16px',
            textAlign: 'center',
            opacity: badgeZen ? 1 : 0.45,
            transition: 'all 0.3s ease'
          }} className="badge-hover-card">
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', filter: badgeZen ? 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.4))' : 'none' }}>🧘</div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.25rem' }}>Zen Master</h4>
            <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>Balanced low stress with 7.5h+ sleep</p>
          </div>

        </div>
      </div>

      {/* Backup and Cache Reset Actions */}
      <div className="card glass-card" style={{ padding: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.95rem', fontWeight: 800, display: 'block', marginBottom: '0.25rem' }}>Aura Security & Data Management</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Manage cloud synchronization, exports, or wipe app caching data.</span>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn btn-outline" onClick={triggerBackup}>
            <Cloud size={16} />
            <span>Sync Cloud Data</span>
          </button>
          
          <button className="btn btn-outline" onClick={triggerReset} style={{ border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444' }}>
            <Trash2 size={16} />
            <span>Reset Cache</span>
          </button>
        </div>
      </div>

    </div>
  );
}
