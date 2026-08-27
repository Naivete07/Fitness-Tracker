import React from 'react';

export default function WorkoutHub({
  isWorkoutRunning,
  isWorkoutPaused,
  workoutType,
  setWorkoutType,
  onStartWorkout,
  onTogglePauseWorkout,
  onStopWorkout,
  workoutElapsedSeconds,
  workoutSteps,
  workoutCalories,
  workoutDistance
}) {
  const formatDuration = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    return [
      hrs.toString().padStart(2, '0'),
      mins.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0')
    ].join(':');
  };

  return (
    <div className="card card-workout">
      <div className="card-header">
        <h2 className="card-title">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="var(--color-primary)" stroke-width="2.5" fill="none"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v8H2z"/><path d="M6 12h8"/></svg>
          Active Workout Hub
        </h2>
        
        {!isWorkoutRunning && (
          <select 
            className="form-input" 
            value={workoutType} 
            onChange={(e) => setWorkoutType(e.target.value)}
            style={{ width: 'auto', padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}
          >
            <option value="walking">🚶 Walking</option>
            <option value="running">🏃 Running</option>
            <option value="cycling">🚴 Cycling</option>
            <option value="swimming">🏊 Swimming</option>
            <option value="yoga">🧘 Yoga / Stretching</option>
          </select>
        )}
      </div>

      <div className="workout-timer-box">
        <div className="workout-timer">{formatDuration(workoutElapsedSeconds)}</div>
        <div className="workout-stats-mini">
          <span>🚶‍♂️ {workoutSteps.toLocaleString()} steps</span>
          <span>🔥 {workoutCalories} kcal</span>
          <span>📍 {workoutDistance.toFixed(2)} km</span>
        </div>
      </div>

      <div className="workout-actions">
        {!isWorkoutRunning ? (
          <button className="btn btn-primary" onClick={() => onStartWorkout(workoutType)} style={{ flex: 1, justifyContent: 'center' }}>
            Start Workout
          </button>
        ) : (
          <>
            <button className="btn btn-outline" onClick={onTogglePauseWorkout} style={{ flex: 1, justifyContent: 'center' }}>
              {isWorkoutPaused ? 'Resume' : 'Pause'}
            </button>
            <button className="btn btn-outline" onClick={onStopWorkout} style={{ flex: 1, justifyContent: 'center', borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>
              End Workout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
