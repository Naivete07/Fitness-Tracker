import React, { useState } from 'react';
import { Plus, X, Award, Flame, Dumbbell, Target } from 'lucide-react';
import { playClick, playChime } from '../utils/audio';

export default function PulseGoals({
  goals,
  onAddGoal,
  onUpdateGoalProgress
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalCurrent, setGoalCurrent] = useState('');
  const [goalUnit, setGoalUnit] = useState('');

  // Calculate Overall Progress
  const calculateOverallProgress = () => {
    if (!goals || goals.length === 0) return 0;
    const total = goals.reduce((acc, goal) => {
      const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
      return acc + pct;
    }, 0);
    return Math.round(total / goals.length);
  };

  const overallProgress = calculateOverallProgress();

  const handleOpenModal = () => {
    playClick();
    setShowAddModal(true);
  };

  const handleCloseModal = () => {
    playClick();
    setShowAddModal(false);
    // Reset fields
    setGoalName('');
    setGoalTarget('');
    setGoalCurrent('');
    setGoalUnit('');
  };

  const handleSubmitGoal = (e) => {
    e.preventDefault();
    if (!goalName || !goalTarget) return;

    playChime();
    const newGoal = {
      id: Date.now(),
      name: goalName,
      target: parseFloat(goalTarget),
      current: parseFloat(goalCurrent) || 0,
      unit: goalUnit || '',
      icon: goalName.toLowerCase().includes('run') || goalName.toLowerCase().includes('km') 
        ? 'cardio' 
        : (goalName.toLowerCase().includes('kg') || goalName.toLowerCase().includes('press') ? 'strength' : 'general')
    };

    if (onAddGoal) onAddGoal(newGoal);
    handleCloseModal();
  };

  const adjustProgress = (goalId, direction) => {
    playClick();
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    let step = 1;
    if (goal.unit.toLowerCase() === 'kg') step = 0.5;
    else if (goal.unit.toLowerCase() === 'steps') step = 500;

    let newCurrent = goal.current;
    if (direction === 'up') {
      newCurrent = Math.min(goal.target, goal.current + step);
    } else {
      newCurrent = Math.max(0, goal.current - step);
    }

    newCurrent = parseFloat(newCurrent.toFixed(1));

    if (onUpdateGoalProgress) {
      onUpdateGoalProgress(goalId, newCurrent);
    }
  };

  return (
    <div className="card card-pulse-goals" style={{ width: '100%', padding: '2.25rem', position: 'relative' }}>
      
      {/* Title Header */}
      <div className="card-header" style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <h2 className="card-title" style={{ fontSize: '1.65rem' }}>
          <Target size={24} style={{ color: '#a3e635' }} />
          Fitness Goals
        </h2>
        <button className="btn btn-outline" onClick={handleOpenModal} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
          <Plus size={14} />
          <span>New Target</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Left Column: Overall Progress & Quote */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'space-between' }}>
          
          <div className="goals-progress-card" style={{ margin: 0, padding: '2rem' }}>
            <div className="goals-prog-header" style={{ marginBottom: '1.5rem' }}>
              <span className="goals-prog-title" style={{ fontSize: '1.1rem' }}>Consistency Progress</span>
              <span className="goals-prog-sub" style={{ fontSize: '0.8rem' }}>Consistency is key.</span>
            </div>
            
            <div className="goals-prog-bar-container" style={{ gap: '1.5rem' }}>
              <span className="goals-prog-percent" style={{ fontSize: '2.25rem' }}>{overallProgress}%</span>
              <div style={{ flex: 1 }}>
                <div className="pulse-sbox-bar-bg" style={{ height: '10px', borderRadius: '5px' }}>
                  <div 
                    className="pulse-sbox-bar-fg" 
                    style={{ 
                      width: `${overallProgress}%`, 
                      height: '100%', 
                      borderRadius: '5px',
                      boxShadow: '0 0 10px rgba(163, 230, 53, 0.4)' 
                    }}
                  ></div>
                </div>
                <span className="goals-prog-lbl" style={{ marginTop: '8px', display: 'block', fontSize: '0.75rem' }}>OVERALL GOALS FULFILLED</span>
              </div>
            </div>
          </div>

          {/* Quote Card */}
          <div className="goals-quote-card" style={{ padding: '1.5rem', margin: 0 }}>
            <span className="goals-quote-icon" style={{ fontSize: '32px' }}>“</span>
            <div className="goals-quote-text" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
              "The only bad workout is the one that didn't happen. Commit to yourself and let consistency build your results."
            </div>
          </div>

        </div>

        {/* Right Column: Active Targets */}
        <div>
          <div className="phone-section-header" style={{ marginBottom: '1rem' }}>
            <span className="phone-section-title" style={{ fontSize: '1.05rem' }}>Active Target Checklist</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {goals.map((goal) => {
              const percent = Math.min(100, Math.round((goal.current / goal.target) * 100));
              const isCompleted = percent >= 100;

              return (
                <div key={goal.id} className="goals-target-item" style={{ margin: 0, padding: '1rem 1.25rem' }}>
                  <div className="goals-target-left">
                    <div className={`goals-target-icon-box ${isCompleted ? 'reached' : ''}`} style={{ width: '40px', height: '40px' }}>
                      {goal.icon === 'cardio' ? (
                        <Flame size={20} />
                      ) : goal.icon === 'strength' ? (
                        <Dumbbell size={20} />
                      ) : (
                        <Award size={20} />
                      )}
                    </div>
                    <div className="goals-target-info">
                      <span className="goals-target-title" style={{ fontSize: '0.95rem' }}>{goal.name}</span>
                      <span className="goals-target-subtitle" style={{ fontSize: '0.78rem' }}>
                        {isCompleted ? (
                          <span style={{ color: '#a3e635', fontWeight: 800 }}>Milestone Reached!</span>
                        ) : (
                          <span>{goal.current}{goal.unit} logged out of {goal.target}{goal.unit}</span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="goals-target-right">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {!isCompleted && (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button 
                            onClick={() => adjustProgress(goal.id, 'down')}
                            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '4px', color: '#64748b', width: '24px', height: '24px', cursor: 'pointer', fontWeight: 900 }}
                          >-</button>
                          <button 
                            onClick={() => adjustProgress(goal.id, 'up')}
                            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '4px', color: '#a3e635', width: '24px', height: '24px', cursor: 'pointer', fontWeight: 900 }}
                          >+</button>
                        </div>
                      )}
                      <span className={`goals-target-percent ${isCompleted ? 'reached' : ''}`} style={{ fontSize: '0.9rem', width: '36px', textAlign: 'right' }}>
                        {percent}%
                      </span>
                      <div className={`goals-target-ring-sm ${isCompleted ? 'reached' : ''}`}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Floating Modal Overlay - Centered Dialog on Web */}
      {showAddModal && (
        <div className="modal-overlay active">
          <div className="modal" style={{ maxWidth: '420px', padding: '2rem' }}>
            <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 className="modal-title" style={{ fontSize: '1.35rem', margin: 0 }}>Create New Target</h3>
              <button 
                onClick={handleCloseModal}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            <p className="modal-subtitle" style={{ marginBottom: '1.5rem' }}>Define a custom fitness objective.</p>

            <form onSubmit={handleSubmitGoal} className="phone-smodal-form">
              <div>
                <label className="phone-smodal-label">Goal Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ width: '100%', marginBottom: '10px' }}
                  placeholder="e.g. Lose 5kg Fat, Run 10km"
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                <div>
                  <label className="phone-smodal-label">Target Metric</label>
                  <input 
                    type="number" 
                    step="any"
                    className="form-input" 
                    style={{ width: '100%' }}
                    placeholder="e.g. 5, 10000"
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="phone-smodal-label">Current Level</label>
                  <input 
                    type="number" 
                    step="any"
                    className="form-input" 
                    style={{ width: '100%' }}
                    placeholder="e.g. 0, 2"
                    value={goalCurrent}
                    onChange={(e) => setGoalCurrent(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="phone-smodal-label">Unit of Measure</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ width: '100%' }}
                  placeholder="e.g. kg, steps, km"
                  value={goalUnit}
                  onChange={(e) => setGoalUnit(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" className="btn btn-outline" onClick={handleCloseModal} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Create Target</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
