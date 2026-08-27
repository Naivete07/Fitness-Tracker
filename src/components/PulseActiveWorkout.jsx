import React, { useState } from 'react';
import { Play, Plus, Check, StopCircle, Dumbbell } from 'lucide-react';
import { playClick } from '../utils/audio';

const EXERCISE_CATALOG = [
  'Bench Press',
  'Squats',
  'Deadlift',
  'Overhead Press',
  'Bicep Curl',
  'Tricep Pushdown',
  'Lat Pulldown',
  'Leg Extensions',
  'Pull-ups'
];

export default function PulseActiveWorkout({
  isWorkoutRunning,
  workoutType,
  workoutElapsedSeconds,
  activeWorkoutExercises,
  onStartWorkout,
  onStopWorkout,
  onUpdateSet,
  onToggleSetComplete,
  onAddExercise,
  onAddSet,
  onDeleteSet
}) {
  const [selectedExToAdd, setSelectedExToAdd] = useState(EXERCISE_CATALOG[0]);
  const [workoutSelectType, setWorkoutSelectType] = useState('Morning Strength');

  const formatDuration = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    playClick();
    if (onStartWorkout) {
      onStartWorkout(workoutSelectType);
    }
  };

  const handleStop = () => {
    if (onStopWorkout) {
      onStopWorkout();
    }
  };

  const handleAddEx = () => {
    playClick();
    if (onAddExercise) {
      onAddExercise(selectedExToAdd);
    }
  };

  return (
    <div className="card card-pulse-workout" style={{ width: '100%', padding: '2.25rem' }}>
      
      {/* Title Header */}
      <div className="card-header" style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <h2 className="card-title" style={{ fontSize: '1.65rem' }}>
          <Dumbbell size={24} style={{ color: '#a3e635' }} />
          Active Workout Log
        </h2>
        {isWorkoutRunning && (
          <button className="btn" style={{ backgroundColor: '#ef4444', color: 'white', padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={handleStop}>
            <StopCircle size={14} />
            <span>Finish Session</span>
          </button>
        )}
      </div>

      {isWorkoutRunning ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          
          {/* Left Panel: Active session meta & Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="workout-meta-card" style={{ margin: 0, padding: '2rem' }}>
              <span className="workout-meta-tag" style={{ top: '2rem', right: '2rem' }}>
                <span className="dot"></span>
                <span>ACTIVE</span>
              </span>
              <div className="workout-meta-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{workoutType}</div>
              <div className="workout-meta-timer" style={{ fontSize: '2.25rem' }}>
                <span style={{ fontSize: '2rem' }}>⏱️</span>
                <span>{formatDuration(workoutElapsedSeconds)}</span>
              </div>
            </div>

            {/* Add Exercise Panel */}
            <div className="card" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '1.5rem' }}>
              <span className="phone-smodal-label" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', color: '#f8fafc' }}>
                Select Exercise to Add
              </span>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <select 
                  className="form-input" 
                  style={{ flex: 1, padding: '8px' }}
                  value={selectedExToAdd}
                  onChange={(e) => setSelectedExToAdd(e.target.value)}
                >
                  {EXERCISE_CATALOG.map((exName) => (
                    <option key={exName} value={exName}>{exName}</option>
                  ))}
                </select>
                
                <button className="btn btn-primary" style={{ padding: '0 1rem', height: '42px', borderRadius: '10px' }} onClick={handleAddEx}>
                  <Plus size={16} />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Exercises checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {activeWorkoutExercises.map((exercise, exIdx) => {
              const isExCompleted = exercise.sets.length > 0 && exercise.sets.every(s => s.completed);

              return (
                <div key={exIdx} className="workout-exercise-card" style={{ margin: 0, padding: '1.5rem' }}>
                  <div className="workout-ex-header" style={{ marginBottom: '1.25rem' }}>
                    <span className="workout-ex-title" style={{ fontSize: '1.05rem', color: isExCompleted ? '#a3e635' : '#f8fafc' }}>
                      {exercise.name} {isExCompleted && '✓'}
                    </span>
                    
                    <button 
                      className="btn-workout-link" 
                      style={{ fontSize: '0.75rem', fontWeight: 800 }}
                      onClick={() => onAddSet(exIdx)}
                    >
                      + Add Set
                    </button>
                  </div>

                  <div className="workout-set-table">
                    {/* Table Header */}
                    <div className="workout-set-header-row" style={{ gridTemplateColumns: '32px 1fr 1fr 48px', paddingBottom: '8px', marginBottom: '8px' }}>
                      <div className="workout-set-th" style={{ justifyContent: 'center' }}>SET</div>
                      <div className="workout-set-th" style={{ justifyContent: 'center' }}>LBS</div>
                      <div className="workout-set-th" style={{ justifyContent: 'center' }}>REPS</div>
                      <div className="workout-set-th" style={{ justifyContent: 'center' }}>LOG</div>
                    </div>

                    {/* Sets Rows */}
                    {exercise.sets.map((set, setIdx) => (
                      <div key={set.id} className="workout-set-row" style={{ gridTemplateColumns: '32px 1fr 1fr 48px', padding: '6px 0' }}>
                        <div className={`workout-set-num ${set.completed ? 'completed' : ''}`} style={{ width: '24px', height: '24px', fontSize: '0.8rem' }}>
                          {setIdx + 1}
                        </div>
                        
                        <div className="workout-set-input-wrap">
                          <input 
                            type="number" 
                            className="workout-set-input" 
                            style={{ padding: '6px' }}
                            value={set.weight}
                            onChange={(e) => onUpdateSet(exIdx, setIdx, 'weight', parseInt(e.target.value) || 0)}
                            disabled={set.completed}
                          />
                        </div>

                        <div className="workout-set-input-wrap">
                          <input 
                            type="number" 
                            className="workout-set-input" 
                            style={{ padding: '6px' }}
                            value={set.reps}
                            onChange={(e) => onUpdateSet(exIdx, setIdx, 'reps', parseInt(e.target.value) || 0)}
                            disabled={set.completed}
                          />
                        </div>

                        <button 
                          className={`workout-set-check ${set.completed ? 'completed' : ''}`}
                          style={{ width: '24px', height: '24px' }}
                          onClick={() => onToggleSetComplete(exIdx, setIdx)}
                        >
                          {set.completed && <Check size={12} />}
                        </button>
                      </div>
                    ))}
                  </div>

                  {exercise.sets.length > 1 && (
                    <div className="workout-ex-actions" style={{ marginTop: '12px', paddingTop: '8px' }}>
                      <button 
                        className="btn-workout-link"
                        style={{ color: '#ef4444' }}
                        onClick={() => onDeleteSet(exIdx, exercise.sets.length - 1)}
                      >
                        Delete Last Set
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      ) : (
        <div className="workout-inactive-box" style={{ padding: '4rem 2rem' }}>
          <span className="workout-inactive-icon" style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>🏋️‍♂️</span>
          <span className="workout-inactive-title" style={{ fontSize: '1.65rem', marginBottom: '0.75rem' }}>Ready to start training?</span>
          <span className="workout-inactive-text" style={{ fontSize: '0.95rem', maxWidth: '480px', marginBottom: '2rem' }}>
            Select your training program below to start tracking your exercises, weight (LBS), and reps in real time.
          </span>

          <div className="workout-select-wrap" style={{ maxWidth: '360px', margin: '0 auto 1.5rem auto' }}>
            <label className="phone-smodal-label" style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Workout Program</label>
            <select 
              className="form-input" 
              style={{ width: '100%', padding: '10px', height: '45px', marginTop: '4px' }}
              value={workoutSelectType}
              onChange={(e) => setWorkoutSelectType(e.target.value)}
            >
              <option value="Morning Strength">Morning Strength</option>
              <option value="Squat Focus Day">Squat Focus Day</option>
              <option value="Upper Body Push">Upper Body Push</option>
              <option value="Deadlift Pull Day">Deadlift Pull Day</option>
              <option value="Arm Hypertrophy">Arm Hypertrophy</option>
            </select>
          </div>

          <button className="btn btn-primary" onClick={handleStart} style={{ padding: '0 2rem', height: '50px', borderRadius: '14px', fontSize: '0.95rem' }}>
            <Play size={14} fill="currentColor" />
            <span>START TRAINING SESSION</span>
          </button>
        </div>
      )}

    </div>
  );
}
