import React, { useState } from 'react';
import { Compass, Trophy, Flame, ShieldAlert, Sun, CloudRain, Thermometer, Wind, CheckCircle2 } from 'lucide-react';
import { playClick, playChime } from '../utils/audio';

const SPORTS_DATABASE = [
  {
    name: 'Outdoor Trail Running',
    key: 'running',
    goals: ['cardio', 'loss'],
    location: 'outdoor',
    intensity: 'High',
    weatherMatch: ['sunny', 'cold'],
    baseCals: 680,
    muscles: 'Quads, Hamstrings, Calves, Core',
    description: 'High-intensity cardiovascular running over uneven terrain. Excellent for lung capacity and stamina.',
    impact: 'High'
  },
  {
    name: 'Road Cycling',
    key: 'cycling',
    goals: ['cardio', 'loss'],
    location: 'outdoor',
    intensity: 'Medium',
    weatherMatch: ['sunny', 'cold'],
    baseCals: 520,
    muscles: 'Quads, Glutes, Calves, Core',
    description: 'Aerobic lower-body workout. Simulates speed and endurance while placing low direct impact on joint tissues.',
    impact: 'Low'
  },
  {
    name: 'Vinyasa Flow Yoga',
    key: 'yoga',
    goals: ['balance'],
    location: 'indoor',
    intensity: 'Low',
    weatherMatch: ['sunny', 'rainy', 'cold', 'hot'],
    baseCals: 280,
    muscles: 'Shoulders, Core, Hamstrings, Spine stabilizers',
    description: 'Dynamic movement linked with breathing. Builds flexibility, alignment, and reduces mental stress.',
    impact: 'Low'
  },
  {
    name: 'Lap Swimming',
    key: 'swimming',
    goals: ['cardio', 'loss', 'balance'],
    location: 'indoor', // or outdoor but pool makes it flexible
    intensity: 'High',
    weatherMatch: ['sunny', 'hot', 'rainy'],
    baseCals: 620,
    muscles: 'Lats, Shoulders, Core, Full Body',
    description: 'Highly effective full-body endurance sport. Zero-impact environment makes it perfect for joint rehab.',
    impact: 'Low'
  },
  {
    name: 'HIIT Kettlebell Training',
    key: 'running', // Fallback to running/high calorie simulation
    goals: ['strength', 'loss'],
    location: 'indoor',
    intensity: 'High',
    weatherMatch: ['sunny', 'rainy', 'cold', 'hot'],
    baseCals: 720,
    muscles: 'Glutes, Shoulders, Hamstrings, Core',
    description: 'High-intensity intervals using ballistic weights. Develops explosive strength and speeds up metabolism.',
    impact: 'Medium'
  },
  {
    name: 'Indoor Rock Climbing',
    key: 'cycling', // Fallback to cycling/isometric work
    goals: ['strength', 'balance'],
    location: 'indoor',
    intensity: 'Medium',
    weatherMatch: ['sunny', 'rainy', 'cold', 'hot'],
    baseCals: 480,
    muscles: 'Forearms, Lats, Core, Finger tendons',
    description: 'Combination of strength, core stability, and problem solving. Extremely low impact but high intensity.',
    impact: 'Low'
  },
  {
    name: 'Power Walking / Hiking',
    key: 'walking',
    goals: ['cardio', 'balance'],
    location: 'outdoor',
    intensity: 'Low',
    weatherMatch: ['sunny', 'cold'],
    baseCals: 360,
    muscles: 'Quads, Calves, Lower Back',
    description: 'Steep incline hiking or fast walking. High endurance benefits with reduced peak spinal stress.',
    impact: 'Medium'
  }
];

export default function SportsAdvisor({ bodyStats, onSelectSport }) {
  const [goal, setGoal] = useState('cardio');
  const [locationPref, setLocationPref] = useState('any');
  const [weatherSim, setWeatherSim] = useState('sunny');
  const [successToast, setSuccessToast] = useState(null);

  // Read BMI if available to determine joint risk
  const userWeight = bodyStats?.weight || 70; // kg
  const userBmi = bodyStats?.bmi || 22;
  const isHighJointRisk = userBmi >= 27.5; // BMI over 27.5 indicates low-impact preference

  // Calculate Match Score for each activity
  const getRecommendations = () => {
    return SPORTS_DATABASE.map(sport => {
      let score = 100;
      const reasons = [];

      // 1. Goal Match (Core factor)
      if (sport.goals.includes(goal)) {
        score += 10;
        reasons.push('Perfect match for your primary fitness objective.');
      } else {
        score -= 30;
        reasons.push('Does not directly target your fitness goals.');
      }

      // 2. Indoor/Outdoor Preferences
      if (locationPref !== 'any') {
        if (sport.location === locationPref || sport.location === 'both') {
          score += 10;
        } else {
          score -= 35;
          reasons.push(`User prefers ${locationPref} activities; this sport is ${sport.location}.`);
        }
      }

      // 3. Weather compatibility
      if (sport.location === 'outdoor') {
        if (weatherSim === 'rainy') {
          score -= 40;
          reasons.push('⚠️ Weather Warning: High precipitation outdoors.');
        } else if (weatherSim === 'hot') {
          score -= 15;
          reasons.push('Heat caution: Stay hydrated for outdoor training.');
        } else if (weatherSim === 'cold') {
          score -= 5;
          reasons.push('Cold conditions: Dress in layers.');
        }
      }

      // 4. Joint protection (BMI adjustments)
      if (isHighJointRisk) {
        if (sport.impact === 'Low') {
          score += 15;
          reasons.push('🛡️ Safe: Zero/Low-impact activity highly recommended for your BMI range.');
        } else if (sport.impact === 'High') {
          score -= 20;
          reasons.push('Caution: High-impact running/jumping may place load on joints.');
        }
      }

      // Normalize
      const finalScore = Math.max(10, Math.min(100, score));
      
      // Calculate customized calories based on weight: (BaseCals at 70kg) * weightRatio
      const customCalories = Math.round(sport.baseCals * (userWeight / 70));

      return {
        ...sport,
        matchScore: finalScore,
        customCalories,
        reasons
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3); // Top 3
  };

  const recommendations = getRecommendations();

  const handleActivate = (sport) => {
    playChime();
    onSelectSport(sport.name, sport.key);
    setSuccessToast(`Active Sport set to: ${sport.name}! Redirected to Dashboard.`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handlePrefChange = (setter, val) => {
    playClick();
    setter(val);
  };

  return (
    <div className="card card-analyzer" style={{ width: '100%' }}>
      <div className="card-header">
        <h2 className="card-title">
          <Compass size={18} style={{ stroke: 'var(--color-primary)' }} />
          Smart Sports Advisor
        </h2>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>
          {isHighJointRisk ? '🛡️ Low-Impact Recommendations Enabled' : 'Standard Fitness Mode'}
        </span>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: 500 }}>
        Tailors physical activities based on your goals, weather conditions, and body composition indices.
      </p>

      {/* Selectors Form */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem', padding: '1.25rem', background: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: '20px' }}>
        
        {/* Fitness Goal */}
        <div>
          <label className="form-label">Fitness Objective</label>
          <select className="form-input" value={goal} onChange={(e) => handlePrefChange(setGoal, e.target.value)}>
            <option value="cardio">❤️ Cardio Endurance</option>
            <option value="strength">💪 Strength & Power</option>
            <option value="loss">🔥 Calorie Burn / Weight</option>
            <option value="balance">🧘 Balance & Flexibility</option>
          </select>
        </div>

        {/* Location Preference */}
        <div>
          <label className="form-label">Location Preference</label>
          <select className="form-input" value={locationPref} onChange={(e) => handlePrefChange(setLocationPref, e.target.value)}>
            <option value="any">🌍 Any Location</option>
            <option value="outdoor">🌳 Outdoor Nature</option>
            <option value="indoor">🏠 Indoor Facility</option>
          </select>
        </div>

        {/* Weather simulation */}
        <div>
          <label className="form-label">Simulate Weather</label>
          <select className="form-input" value={weatherSim} onChange={(e) => handlePrefChange(setWeatherSim, e.target.value)}>
            <option value="sunny">☀️ Sunny & Dry</option>
            <option value="hot">🥵 Hot / Summer</option>
            <option value="rainy">🌧️ Heavy Rain / Wet</option>
            <option value="cold">❄️ Cold / Winter</option>
          </select>
        </div>

      </div>

      {/* Recommendations Cards Grid */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Trophy size={18} style={{ stroke: 'var(--color-warning)' }} />
        Top Recommended Activities
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.75rem' }}>
        {recommendations.map((sport, index) => {
          const isExcellent = sport.matchScore >= 80;
          const scoreColor = isExcellent ? 'var(--color-success)' : (sport.matchScore >= 50 ? 'var(--color-warning)' : 'var(--color-danger)');

          return (
            <div 
              key={sport.name} 
              className="card" 
              style={{ 
                padding: '1.5rem', 
                border: '1px solid var(--border-color)', 
                background: 'rgba(255, 255, 255, 0.03)', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
                height: '100%',
                position: 'relative'
              }}
            >
              {/* Card Ribbon for Rank */}
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', width: '24px', height: '24px', borderRadius: '50%', backgroundColor: scoreColor, color: 'white', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800 }}>
                {index + 1}
              </div>

              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 800, paddingRight: '1.5rem', marginBottom: '0.75rem', color: 'var(--text-main)' }}>
                  {sport.name}
                </h4>

                {/* Match Score Indicator */}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800, color: scoreColor, marginBottom: '0.25rem' }}>
                    <span>MATCH RATING</span>
                    <span>{sport.matchScore}%</span>
                  </div>
                  <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--border-color)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ width: `${sport.matchScore}%`, height: '100%', backgroundColor: scoreColor }}></div>
                  </div>
                </div>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4', marginBottom: '1rem', fontWeight: 500 }}>
                  {sport.description}
                </p>

                {/* Micro Details List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 700 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Burn:</span>
                    <span style={{ color: 'var(--color-danger)' }}>🔥 {sport.customCalories} kcal/hr</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 700 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Target:</span>
                    <span>{sport.muscles}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 700 }}>
                    <span style={{ color: 'var(--text-muted)' }}>Impact:</span>
                    <span style={{ color: sport.impact === 'High' ? 'var(--color-danger)' : 'var(--color-success)' }}>
                      {sport.impact} Impact
                    </span>
                  </div>
                </div>
              </div>

              {/* Action buttons or Warning Reasons */}
              <div>
                {sport.reasons.length > 0 && (
                  <div style={{ padding: '0.65rem 0.85rem', background: 'var(--bg-app)', borderRadius: '12px', borderLeft: `3px solid ${scoreColor}`, marginBottom: '1rem', maxHeight: '75px', overflowY: 'auto' }}>
                    {sport.reasons.map((r, i) => (
                      <div key={i} style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '2px' }}>
                        {r}
                      </div>
                    ))}
                  </div>
                )}

                <button 
                  className="btn btn-primary" 
                  onClick={() => handleActivate(sport)}
                  style={{ width: '100%', justifyContent: 'center', padding: '0.65rem 1rem', fontSize: '0.8rem', borderRadius: '12px' }}
                >
                  Activate Sport
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {successToast && (
        <div className="toast show">
          <div className="toast-icon success">✓</div>
          <span>{successToast}</span>
        </div>
      )}
    </div>
  );
}
