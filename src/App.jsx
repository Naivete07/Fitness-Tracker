import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Flame, MapPin, Clock, Droplet, Moon, 
  Sparkles, Heart, Compass, Sun, Moon as MoonIcon,
  CheckCircle, Plus, Edit2, RefreshCw, Smartphone, Camera, Trophy, Play, Target, BarChart2,
  User
} from 'lucide-react';
import { playClick, playChime, playStartWorkout, playStopWorkout } from './utils/audio';
import SmartwatchEmulator from './components/SmartwatchEmulator';
import BodyAnalyzer from './components/BodyAnalyzer';
import WorkoutHub from './components/WorkoutHub';
import WaterLogger from './components/WaterLogger';
import SleepStageTracker from './components/SleepStageTracker';
import DashboardChart from './components/DashboardChart';
import PostureAnalyzer from './components/PostureAnalyzer';
import SportsAdvisor from './components/SportsAdvisor';
import PulseDashboard from './components/PulseDashboard';
import PulseAnalysis from './components/PulseAnalysis';
import PulseGoals from './components/PulseGoals';
import PulseActiveWorkout from './components/PulseActiveWorkout';
import UserProfile from './components/UserProfile';


export default function App() {
  // --- Core State ---
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dailySteps, setDailySteps] = useState(4328);
  const [stepGoal, setStepGoal] = useState(10000);
  const [calories, setCalories] = useState(145);
  const [distance, setDistance] = useState(3.12);
  const [activeMinutes, setActiveMinutes] = useState(28);
  const [waterIntake, setWaterIntake] = useState(750);
  const [sleepHours, setSleepHours] = useState(7.5);
  
  // Profile settings state
  const [profileName, setProfileName] = useState('Alex Rivera');
  const [profileAvatar, setProfileAvatar] = useState('⚡');
  const [profileGoal, setProfileGoal] = useState('Strength & Muscle');
  const [profileActivity, setProfileActivity] = useState('Moderately Active');
  const [profileTheme, setProfileTheme] = useState('grad-orange');

  // Lifted user stats states (Source of Truth)
  const [isLoaded, setIsLoaded] = useState(false);
  const [userAge, setUserAge] = useState(26);
  const [userGender, setUserGender] = useState('male');
  const [userHeight, setUserHeight] = useState(172);
  const [userWeight, setUserWeight] = useState(68);
  const [userSleep, setUserSleep] = useState(7.5);
  const [userStress, setUserStress] = useState('moderate');

  // Compute body stats dynamically based on lifted metrics
  const calculateBodyStats = (ageVal, genderVal, heightVal, weightVal, sleepVal, stressVal) => {
    const heightM = heightVal / 100;
    const bmi = parseFloat((weightVal / (heightM * heightM)).toFixed(1));
    
    let bmr = Math.round(10 * weightVal + 6.25 * heightVal - 5 * ageVal);
    if (genderVal === 'male') bmr += 5;
    else bmr -= 161;

    let bmiStatus = 'Normal weight';
    let bmiClass = 'excellent';
    if (bmi < 18.5) {
      bmiStatus = 'Underweight';
      bmiClass = 'caution';
    } else if (bmi >= 25 && bmi < 30) {
      bmiStatus = 'Overweight';
      bmiClass = 'fair';
    } else if (bmi >= 30) {
      bmiStatus = 'Obese';
      bmiClass = 'caution';
    }

    let score = 100;
    if (bmiStatus === 'Underweight' || bmiStatus === 'Overweight') score -= 15;
    if (bmiStatus === 'Obese') score -= 30;
    if (sleepVal < 6 || sleepVal > 9) score -= 15;
    if (stressVal === 'high') score -= 20;
    if (stressVal === 'moderate') score -= 5;

    let overallRating = 'Excellent';
    let ratingClass = 'excellent';
    if (score < 60) {
      overallRating = 'Caution';
      ratingClass = 'caution';
    } else if (score < 85) {
      overallRating = 'Fair';
      ratingClass = 'fair';
    }

    const carbsG = Math.round((bmr * 0.50) / 4);
    const proteinG = Math.round((bmr * 0.25) / 4);
    const fatG = Math.round((bmr * 0.25) / 9);

    const tips = [];
    if (bmiStatus === 'Overweight' || bmiStatus === 'Obese') {
      tips.push("Engage in 150-300 mins of cardio. Aim for calories deficit (~300 kcal).");
      tips.push("Incorporate fiber-rich whole grains and proteins to boost metabolism.");
    } else if (bmiStatus === 'Underweight') {
      tips.push("Focus on nutrient-dense calorie builders (avocados, seeds, nuts).");
      tips.push("Prioritize strength training over intense aerobic cardio sessions.");
    } else {
      tips.push("Optimal BMI! Balance with daily activity and calorie maintenance.");
    }

    if (sleepVal < 7) {
      tips.push("Target 7-8 hours sleep. Lack of sleep lowers BMR and increases cortisol.");
    }
    if (stressVal === 'high') {
      tips.push("Practice 10 minutes of deep meditation. Stress triggers cortisol causing weight gain.");
    }

    return {
      age: ageVal,
      gender: genderVal,
      height: heightVal,
      weight: weightVal,
      sleep: sleepVal,
      stress: stressVal,
      bmi,
      bmiStatus,
      bmiClass,
      bmr,
      overallRating,
      ratingClass,
      carbsG,
      proteinG,
      fatG,
      tips
    };
  };

  // Sync BMR and bodyStats on metric state modifications
  useEffect(() => {
    const nextStats = calculateBodyStats(userAge, userGender, userHeight, userWeight, userSleep, userStress);
    setBodyStats(nextStats);
    setBmrValue(nextStats.bmr);
  }, [userAge, userGender, userHeight, userWeight, userSleep, userStress]);

  // Smartwatch state
  const [connectedDevice, setConnectedDevice] = useState(null);
  const [liveBpm, setLiveBpm] = useState(null);

  // Workout state
  const [isWorkoutRunning, setIsWorkoutRunning] = useState(false);
  const [isWorkoutPaused, setIsWorkoutPaused] = useState(false);
  const [workoutType, setWorkoutType] = useState('walking');
  const [workoutElapsedSeconds, setWorkoutElapsedSeconds] = useState(0);
  const [workoutSteps, setWorkoutSteps] = useState(0);
  const [workoutCalories, setWorkoutCalories] = useState(0);
  const [workoutDistance, setWorkoutDistance] = useState(0.0);
  
  // Body Stats state
  const [bodyStats, setBodyStats] = useState(null);
  const [bmrValue, setBmrValue] = useState(1650);

  // Weekly history
  const [weeklySteps, setWeeklySteps] = useState([5420, 7120, 6890, 8100, 4328, 0, 0]);

  // Modal & Toast states
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [goalInput, setGoalInput] = useState(10000);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Refs for intervals
  const bpmIntervalRef = useRef(null);
  const stepIntervalRef = useRef(null);
  const workoutIntervalRef = useRef(null);

  // --- PulseFit App States ---
  const workspaceRef = useRef(null);
  const [pulseScore, setPulseScore] = useState(84);
  const [prevPulseScore] = useState(82);
  const [targetPulseScore] = useState(90);
  const [trendPulseScore] = useState(2);
  const [enduranceScore, setEnduranceScore] = useState(68);
  const [recoveryScore, setRecoveryScore] = useState(92);
  const [cardioLoad, setCardioLoad] = useState(75);
  const [muscleStrain, setMuscleStrain] = useState(45);
  const [flexibility, setFlexibility] = useState(20);

  const [completedWorkouts, setCompletedWorkouts] = useState([
    { name: 'Upper Body Power', duration: '45m', calories: 328, when: 'YESTERDAY', type: 'strength' }
  ]);

  const [fitnessGoals, setFitnessGoals] = useState([
    { id: 1, name: 'Lose 5kg Fat', target: 5.0, current: 2.1, unit: 'kg', icon: 'general' },
    { id: 2, name: 'Run 5km in 25m', target: 25.0, current: 25.0, unit: 'm', icon: 'cardio' },
    { id: 3, name: '100kg Bench Press', target: 100.0, current: 90.0, unit: 'kg', icon: 'strength' }
  ]);

  const [activeWorkoutExercises, setActiveWorkoutExercises] = useState([
    {
      name: 'Bench Press',
      sets: [
        { id: 101, weight: 135, reps: 10, completed: true },
        { id: 102, weight: 185, reps: 8, completed: true },
        { id: 103, weight: 205, reps: 5, completed: false }
      ]
    },
    {
      name: 'Squats',
      sets: [
        { id: 104, weight: 225, reps: 8, completed: true },
        { id: 105, weight: 245, reps: 6, completed: false },
        { id: 106, weight: 265, reps: 4, completed: false }
      ]
    }
  ]);


  // --- Initial Mount & Load Caches ---
  useEffect(() => {
    const saved = localStorage.getItem('aurafit_state_react');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.dailySteps) setDailySteps(parsed.dailySteps);
        if (parsed.stepGoal) {
          setStepGoal(parsed.stepGoal);
          setGoalInput(parsed.stepGoal);
        }
        if (parsed.calories) setCalories(parsed.calories);
        if (parsed.distance) setDistance(parsed.distance);
        if (parsed.activeMinutes) setActiveMinutes(parsed.activeMinutes);
        if (parsed.waterIntake) setWaterIntake(parsed.waterIntake);
        if (parsed.sleepHours) setSleepHours(parsed.sleepHours);
        if (parsed.weeklySteps) setWeeklySteps(parsed.weeklySteps);
        if (parsed.bodyStats) setBodyStats(parsed.bodyStats);
        if (parsed.profileName) setProfileName(parsed.profileName);
        if (parsed.profileAvatar) setProfileAvatar(parsed.profileAvatar);
        if (parsed.profileGoal) setProfileGoal(parsed.profileGoal);
        if (parsed.profileActivity) setProfileActivity(parsed.profileActivity);
        if (parsed.profileTheme) setProfileTheme(parsed.profileTheme);

        // Load physical stats
        const ageVal = parsed.userAge || parsed.bodyStats?.age || 26;
        const genderVal = parsed.userGender || parsed.bodyStats?.gender || 'male';
        const heightVal = parsed.userHeight || parsed.bodyStats?.height || 172;
        const weightVal = parsed.userWeight || parsed.bodyStats?.weight || 68;
        const sleepVal = parsed.userSleep || parsed.bodyStats?.sleep || 7.5;
        const stressVal = parsed.userStress || parsed.bodyStats?.stress || 'moderate';

        setUserAge(ageVal);
        setUserGender(genderVal);
        setUserHeight(heightVal);
        setUserWeight(weightVal);
        setUserSleep(sleepVal);
        setUserStress(stressVal);
      } catch (e) {
        console.error("Failed to load local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // --- Save State to Cache ---
  useEffect(() => {
    if (!isLoaded) return;
    const stateToSave = {
      theme,
      dailySteps,
      stepGoal,
      calories,
      distance,
      activeMinutes,
      waterIntake,
      sleepHours,
      weeklySteps,
      bodyStats,
      profileName,
      profileAvatar,
      profileGoal,
      profileActivity,
      profileTheme,
      userAge,
      userGender,
      userHeight,
      userWeight,
      userSleep,
      userStress
    };
    localStorage.setItem('aurafit_state_react', JSON.stringify(stateToSave));
  }, [isLoaded, theme, dailySteps, stepGoal, calories, distance, activeMinutes, waterIntake, sleepHours, weeklySteps, bodyStats, profileName, profileAvatar, profileGoal, profileActivity, profileTheme, userAge, userGender, userHeight, userWeight, userSleep, userStress]);

  // --- Theme Application ---
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // --- Smartwatch Simulation Loops ---
  useEffect(() => {
    if (connectedDevice) {
      // Simulate Heart Rate BPM Fluctuations
      setLiveBpm(72);
      bpmIntervalRef.current = setInterval(() => {
        const minBpm = isWorkoutRunning ? 110 : 60;
        const maxBpm = isWorkoutRunning ? 145 : 85;
        setLiveBpm(prev => {
          const change = Math.floor(Math.random() * 7) - 3; // -3 to +3
          return Math.max(minBpm, Math.min(maxBpm, (prev || 72) + change));
        });
      }, 1500);

      // Simulate step streams from watch
      stepIntervalRef.current = setInterval(() => {
        const stepInc = isWorkoutRunning 
          ? (workoutType === 'running' ? Math.floor(Math.random() * 12) + 15 : Math.floor(Math.random() * 6) + 4)
          : Math.floor(Math.random() * 3); // Slow casual movement
        
        if (stepInc > 0) {
          triggerAddSteps(stepInc);
        }
      }, 2000);
    } else {
      setLiveBpm(null);
      if (bpmIntervalRef.current) clearInterval(bpmIntervalRef.current);
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    }

    return () => {
      if (bpmIntervalRef.current) clearInterval(bpmIntervalRef.current);
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
    };
  }, [connectedDevice, isWorkoutRunning, workoutType]);

  // --- Workout Tracker Interval ---
  useEffect(() => {
    if (isWorkoutRunning && !isWorkoutPaused) {
      workoutIntervalRef.current = setInterval(() => {
        setWorkoutElapsedSeconds(prev => prev + 1);
        
        // Calorie burn and distance based on activity type per second
        let calRate = 0.08; // default
        let distRate = 0.0016; // default km/sec
        
        if (workoutType === 'walking') { calRate = 0.09; distRate = 0.0015; }
        else if (workoutType === 'running') { calRate = 0.20; distRate = 0.0033; }
        else if (workoutType === 'cycling') { calRate = 0.14; distRate = 0.0066; }
        else if (workoutType === 'swimming') { calRate = 0.18; distRate = 0.0008; }
        else if (workoutType === 'yoga') { calRate = 0.05; distRate = 0.0; }

        const calsInc = Math.random() < (calRate % 1) ? Math.floor(calRate) + 1 : Math.floor(calRate);
        if (calsInc > 0) {
          setCalories(prev => prev + calsInc);
          setWorkoutCalories(prev => prev + calsInc);
        }

        if (distRate > 0) {
          setDistance(prev => parseFloat((prev + distRate).toFixed(2)));
          setWorkoutDistance(prev => parseFloat((prev + distRate).toFixed(3)));
        }

        // If smartwatch is disconnected, auto count steps to simulate workout
        if (!connectedDevice) {
          let stepRate = 0;
          if (workoutType === 'walking') stepRate = 2.2;
          else if (workoutType === 'running') stepRate = 3.6;
          else if (workoutType === 'cycling') stepRate = 0.4;
          else if (workoutType === 'swimming') stepRate = 0.8; // represents strokes
          else if (workoutType === 'yoga') stepRate = 0.1; // represents deep stretches

          const stepsInc = Math.random() < (stepRate % 1) ? Math.floor(stepRate) + 1 : Math.floor(stepRate);
          if (stepsInc > 0) {
            setDailySteps(prev => {
              const nextSteps = prev + stepsInc;
              if (prev < stepGoal && nextSteps >= stepGoal) {
                setTimeout(() => {
                  playChime();
                  triggerToast("🏆 Awesome! You hit your step goal!");
                }, 300);
              }
              return nextSteps;
            });
            setWorkoutSteps(prev => prev + stepsInc);
          }
        }
      }, 1000);
    } else {
      if (workoutIntervalRef.current) clearInterval(workoutIntervalRef.current);
    }

    return () => {
      if (workoutIntervalRef.current) clearInterval(workoutIntervalRef.current);
    };
  }, [isWorkoutRunning, isWorkoutPaused, connectedDevice, workoutType, stepGoal]);

  // --- Toast Trigger helper ---
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // --- Add steps logic ---
  const triggerAddSteps = (amount) => {
    setDailySteps(prev => {
      const nextSteps = prev + amount;
      
      // Goal celebration chime
      if (prev < stepGoal && nextSteps >= stepGoal) {
        setTimeout(() => {
          playChime();
          triggerToast("🏆 Awesome! You hit your step goal!");
        }, 300);
      }

      // Check current day and update history
      const dayIdx = new Date().getDay();
      const adjustedIdx = dayIdx === 0 ? 6 : dayIdx - 1; // Mon-Sun index
      setWeeklySteps(history => {
        const newHistory = [...history];
        newHistory[adjustedIdx] = nextSteps;
        return newHistory;
      });

      return nextSteps;
    });

    // Calories: approx 0.04 kcal per step
    setCalories(prev => prev + Math.round(amount * 0.04));
    // Distance: approx 0.0008 km per step
    setDistance(prev => parseFloat((prev + (amount * 0.0008)).toFixed(2)));
    // Active minutes: approx 1 min per 120 steps
    setActiveMinutes(prev => prev + Math.round(amount / 120));

    // Workout details
    if (isWorkoutRunning && !isWorkoutPaused) {
      setWorkoutSteps(prev => prev + amount);
      setWorkoutCalories(prev => prev + Math.round(amount * 0.04));
      setWorkoutDistance(prev => parseFloat((prev + (amount * 0.0008)).toFixed(2)));
    }
  };

  // --- Device Handlers ---
  const handleWatchConnect = (device) => {
    setConnectedDevice(device);
    triggerToast(`Connected to ${device.name}!`);
  };

  const handleWatchDisconnect = () => {
    setConnectedDevice(null);
    triggerToast("Wearable disconnected.");
  };

  const syncDeviceManually = () => {
    playClick();
    triggerToast("Syncing smartwatch logs...");
    setTimeout(() => {
      const added = Math.floor(Math.random() * 300) + 120;
      triggerAddSteps(added);
      playChime();
      triggerToast(`Synced! Added ${added} steps.`);
    }, 1200);
  };

  // --- Workout Handlers ---
  const startWorkoutSession = (type) => {
    playStartWorkout();
    setWorkoutType(type);
    setIsWorkoutRunning(true);
    setIsWorkoutPaused(false);
    setWorkoutElapsedSeconds(0);
    setWorkoutSteps(0);
    setWorkoutCalories(0);
    setWorkoutDistance(0.0);
    triggerToast(`Workout Session Started: ${type.toUpperCase()}`);
  };

  const togglePauseWorkoutSession = () => {
    playClick();
    setIsWorkoutPaused(prev => {
      triggerToast(prev ? "Workout Resumed!" : "Workout Paused");
      return !prev;
    });
  };

  const stopWorkoutSession = () => {
    playStopWorkout();
    setIsWorkoutRunning(false);
    setIsWorkoutPaused(false);
    
    const mins = Math.floor(workoutElapsedSeconds / 60);
    const secs = workoutElapsedSeconds % 60;
    const formattedDuration = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    // Calculate calories burned: if strength workout, 8 kcal/min. Otherwise cardiorate.
    const calculatedCals = workoutCalories > 0 ? workoutCalories : Math.round(workoutElapsedSeconds * 0.15);
    
    // Save to completed history list
    const newLog = {
      name: workoutType.toUpperCase().includes('STRENGTH') || workoutType.toUpperCase().includes('SQUAT') || workoutType.toUpperCase().includes('PUSH')
        ? workoutType
        : `${workoutType} Training`,
      duration: `${mins}m ${secs}s`,
      calories: calculatedCals,
      when: 'JUST NOW',
      type: workoutType.toLowerCase().includes('strength') || workoutType.toLowerCase().includes('squat') || workoutType.toLowerCase().includes('push') ? 'strength' : 'cardio'
    };

    setCompletedWorkouts(prev => [newLog, ...prev]);

    // Also update main dashboard stats
    setCalories(prev => prev + calculatedCals);
    setActiveMinutes(prev => prev + mins);

    alert(`Workout Completed!\nSummary (${workoutType})\n------------------------\nDuration: ${formattedDuration}\nCalories Burned: ${calculatedCals} kcal\nSteps Taken: ${workoutSteps.toLocaleString()}`);
    
    setWorkoutElapsedSeconds(0);
  };

  // --- PulseFit Handlers ---
  const scrollToPhone = (phoneId) => {
    let elementId = '';
    if (phoneId === 'home') elementId = 'phone-home';
    else if (phoneId === 'analysis') elementId = 'phone-analysis';
    else if (phoneId === 'goals') elementId = 'phone-goals';
    else if (phoneId === 'workout') elementId = 'phone-workout';

    if (elementId && workspaceRef.current) {
      const el = workspaceRef.current.querySelector(`#${elementId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  const handlePhoneStartWorkout = () => {
    setActiveTab('workout');
    if (!isWorkoutRunning) {
      handlePhoneStartWorkoutSession('Morning Strength');
    }
  };

  const handlePhoneStartWorkoutSession = (type) => {
    playStartWorkout();
    setWorkoutType(type);
    setIsWorkoutRunning(true);
    setIsWorkoutPaused(false);
    setWorkoutElapsedSeconds(0);
    setWorkoutSteps(0);
    setWorkoutCalories(0);
    setWorkoutDistance(0.0);
    triggerToast(`Session Started: ${type}`);
    
    // Reset exercise sets completed status
    setActiveWorkoutExercises(prev => prev.map(ex => ({
      ...ex,
      sets: ex.sets.map(s => ({ ...s, completed: false }))
    })));
  };

  const handlePhoneStopWorkoutSession = () => {
    stopWorkoutSession();
  };

  const handleAddGoal = (newGoal) => {
    setFitnessGoals(prev => [newGoal, ...prev]);
    triggerToast(`Added new goal: ${newGoal.name}`);
  };

  const handleUpdateGoalProgress = (goalId, newProgress) => {
    setFitnessGoals(prev => prev.map(g => {
      if (g.id === goalId) {
        return { ...g, current: newProgress };
      }
      return g;
    }));
  };

  const handleUpdateSet = (exIdx, setIdx, field, value) => {
    setActiveWorkoutExercises(prev => {
      const next = [...prev];
      next[exIdx] = {
        ...next[exIdx],
        sets: next[exIdx].sets.map((s, idx) => {
          if (idx === setIdx) {
            return { ...s, [field]: value };
          }
          return s;
        })
      };
      return next;
    });
  };

  const handleToggleSetComplete = (exIdx, setIdx) => {
    playClick();
    setActiveWorkoutExercises(prev => {
      const next = [...prev];
      const targetSet = next[exIdx].sets[setIdx];
      const newCompleted = !targetSet.completed;
      
      // If completed, play chime and add minor calories
      if (newCompleted) {
        setTimeout(playChime, 150);
        // Strength set completion burns ~12-15 kcal
        setWorkoutCalories(c => c + 15);
      } else {
        setWorkoutCalories(c => Math.max(0, c - 15));
      }

      next[exIdx] = {
        ...next[exIdx],
        sets: next[exIdx].sets.map((s, idx) => {
          if (idx === setIdx) {
            return { ...s, completed: newCompleted };
          }
          return s;
        })
      };
      return next;
    });
  };

  const handleAddExerciseToActiveWorkout = (name) => {
    setActiveWorkoutExercises(prev => [
      ...prev,
      {
        name,
        sets: [
          { id: Date.now() + 1, weight: 135, reps: 10, completed: false },
          { id: Date.now() + 2, weight: 135, reps: 10, completed: false },
          { id: Date.now() + 3, weight: 135, reps: 10, completed: false }
        ]
      }
    ]);
    triggerToast(`Added ${name} to workout log`);
  };

  const handleAddSetToExercise = (exIdx) => {
    setActiveWorkoutExercises(prev => {
      const next = [...prev];
      const sets = next[exIdx].sets;
      const lastSet = sets[sets.length - 1] || { weight: 135, reps: 10 };
      next[exIdx] = {
        ...next[exIdx],
        sets: [
          ...sets,
          { id: Date.now(), weight: lastSet.weight, reps: lastSet.reps, completed: false }
        ]
      };
      return next;
    });
  };

  const handleDeleteSetFromExercise = (exIdx, setIdx) => {
    setActiveWorkoutExercises(prev => {
      const next = [...prev];
      next[exIdx] = {
        ...next[exIdx],
        sets: next[exIdx].sets.filter((_, idx) => idx !== setIdx)
      };
      return next;
    });
  };

  const handleAddLissWorkout = () => {
    playChime();
    const lissLog = {
      name: 'LISS Steady State Cardio',
      duration: '45m',
      calories: 300,
      when: 'TODAY',
      type: 'cardio'
    };
    setCompletedWorkouts(prev => [lissLog, ...prev]);
    setCalories(c => c + 300);
    setActiveMinutes(m => m + 45);
    setDailySteps(s => s + 5000);
    
    // Increment weekly steps on current day
    const dayIdx = new Date().getDay();
    const adjustedIdx = dayIdx === 0 ? 6 : dayIdx - 1;
    setWeeklySteps(history => {
      const newHistory = [...history];
      newHistory[adjustedIdx] = newHistory[adjustedIdx] + 5000;
      return newHistory;
    });

    triggerToast("Logged 45 min LISS Walk (+300 kcal, +5k steps)!");
  };


  // --- Sport Selection Callback ---
  const handleSelectSport = (sportName, sportKey) => {
    setWorkoutType(sportKey);
    setTimeout(() => {
      setActiveTab('dashboard');
      triggerToast(`Sport set to ${sportName}. Let's train!`);
    }, 1200);
  };

  // --- Goal Save ---
  const saveStepGoal = () => {
    playClick();
    if (goalInput && goalInput >= 1000) {
      setStepGoal(goalInput);
      setShowGoalModal(false);
      triggerToast(`Daily step goal set to ${goalInput.toLocaleString()}!`);
    }
  };

  // --- Greeting generation ---
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return `Good morning, ${profileName || 'Champion'}!`;
    if (hr < 18) return `Good afternoon, ${profileName || 'Champion'}!`;
    return `Good evening, ${profileName || 'Champion'}!`;
  };

  // SVG ring properties
  const percentage = Math.min(Math.round((dailySteps / stepGoal) * 100), 200);
  const ringOffset = 628 - (Math.min(dailySteps, stepGoal) / stepGoal) * 628;

  return (
    <div className="app-container">
      {/* Background Ambient Glow Blobs */}
      <div className="bg-blur-blob blob-1"></div>
      <div className="bg-blur-blob blob-2"></div>
      <div className="bg-blur-blob blob-3"></div>
      
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-icon">A</div>
            <span>AuraFit</span>
          </div>
          
          <nav className="menu-items">
            <button 
              className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('dashboard'); }}
            >
              <Activity />
              <span>Dashboard</span>
            </button>
            <button 
              className={`menu-item ${activeTab === 'workout' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('workout'); }}
            >
              <Play />
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                Active Workout
                {isWorkoutRunning && <span className="status-dot connected" style={{ width: '6px', height: '6px', boxShadow: '0 0 8px #a3e635' }}></span>}
              </span>
            </button>
            <button 
              className={`menu-item ${activeTab === 'analysis' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('analysis'); }}
            >
              <BarChart2 />
              <span>Performance</span>
            </button>
            <button 
              className={`menu-item ${activeTab === 'goals' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('goals'); }}
            >
              <Target />
              <span>Fitness Goals</span>
            </button>
            <button 
              className={`menu-item ${activeTab === 'posture' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('posture'); }}
            >
              <Camera />
              <span>Posture Guard</span>
            </button>
            <button 
              className={`menu-item ${activeTab === 'sports' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('sports'); }}
            >
              <Trophy />
              <span>Sports Advisor</span>
            </button>
            <button 
              className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => { playClick(); setActiveTab('profile'); }}
            >
              <User />
              <span>Profile</span>
            </button>
          </nav>
        </div>
        
        <div className="sidebar-footer">
          {connectedDevice ? (
            <div className="device-status-pill">
              <span className="status-dot connected"></span>
              <span>{connectedDevice.name.split(' ')[1] || connectedDevice.name}</span>
            </div>
          ) : (
            <div className="device-status-pill">
              <span className="status-dot"></span>
              <span>Watch Offline</span>
            </div>
          )}
          
          <div className="theme-toggle-wrapper">
            <button className={`theme-mode-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => { playClick(); setTheme('light'); }}>
              <Sun size={15} />
              <span>Light</span>
            </button>
            <button className={`theme-mode-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => { playClick(); setTheme('dark'); }}>
              <MoonIcon size={15} />
              <span>Dark</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="main-content">
        <header className="header">
          <div className="welcome-section">
            <h1>{getGreeting()}</h1>
            <p>Let's make today healthier than yesterday.</p>
          </div>
          <div className="header-actions">
            {connectedDevice && (
              <button className="btn btn-outline" onClick={syncDeviceManually}>
                <RefreshCw size={16} />
                <span>Sync Watch</span>
              </button>
            )}
          </div>
        </header>

        {/* Quick Stats Grid */}
        <section className="stats-strip">
          <div className="stat-pill">
            <div className="stat-pill-icon blue">🔥</div>
            <div className="stat-pill-details">
              <span className="stat-pill-value">{calories.toLocaleString()} kcal</span>
              <span className="stat-pill-label">Calories Burned</span>
            </div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-icon red">📍</div>
            <div className="stat-pill-details">
              <span className="stat-pill-value">{distance.toFixed(2)} km</span>
              <span className="stat-pill-label">Distance</span>
            </div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-icon orange">⚡</div>
            <div className="stat-pill-details">
              <span className="stat-pill-value">{activeMinutes} min</span>
              <span className="stat-pill-label">Active Time</span>
            </div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-icon purple">💧</div>
            <div className="stat-pill-details">
              <span className="stat-pill-value">{waterIntake} ml</span>
              <span className="stat-pill-label">Water Intake</span>
            </div>
          </div>
        </section>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-grid">
            <PulseDashboard
              dailySteps={dailySteps}
              stepGoal={stepGoal}
              calories={calories}
              activeMinutes={activeMinutes}
              completedWorkouts={completedWorkouts}
              onStartWorkoutClick={handlePhoneStartWorkout}
              onNavClick={(tab) => setActiveTab(tab)}
              profileName={profileName}
              profileAvatar={profileAvatar}
            />

            {/* Smartwatch emulator dial container */}
            <section className="card card-device" id="wearable-companion-dial">
              <SmartwatchEmulator 
                connectedDevice={connectedDevice}
                onConnect={handleWatchConnect}
                onDisconnect={handleWatchDisconnect}
                dailySteps={dailySteps}
                stepGoal={stepGoal}
                onAddSteps={triggerAddSteps}
                isWorkoutRunning={isWorkoutRunning}
                workoutType={workoutType}
                onStartWorkout={startWorkoutSession}
                onStopWorkout={stopWorkoutSession}
                liveBpm={liveBpm}
                setLiveBpm={setLiveBpm}
              />
            </section>

            {/* Sleep Stage Tracker */}
            <SleepStageTracker 
              sleepHours={sleepHours}
              setSleepHours={setSleepHours}
            />

            {/* Water Intake Tracker */}
            <WaterLogger 
              waterIntake={waterIntake}
              setWaterIntake={setWaterIntake}
            />

            {/* Body health condition analyzer */}
            <div id="analyzer-card-view">
              <BodyAnalyzer 
                bodyStats={bodyStats}
                userAge={userAge}
                setUserAge={setUserAge}
                userGender={userGender}
                setUserGender={setUserGender}
                userHeight={userHeight}
                setUserHeight={setUserHeight}
                userWeight={userWeight}
                setUserWeight={setUserWeight}
                userSleep={userSleep}
                setUserSleep={setUserSleep}
                userStress={userStress}
                setUserStress={setUserStress}
                bmrValue={bmrValue}
                setBmrValue={setBmrValue}
              />
            </div>
          </div>
        )}

        {/* Workout Tab */}
        {activeTab === 'workout' && (
          <PulseActiveWorkout
            isWorkoutRunning={isWorkoutRunning}
            workoutType={workoutType}
            workoutElapsedSeconds={workoutElapsedSeconds}
            activeWorkoutExercises={activeWorkoutExercises}
            onStartWorkout={handlePhoneStartWorkoutSession}
            onStopWorkout={handlePhoneStopWorkoutSession}
            onUpdateSet={handleUpdateSet}
            onToggleSetComplete={handleToggleSetComplete}
            onAddExercise={handleAddExerciseToActiveWorkout}
            onAddSet={handleAddSetToExercise}
            onDeleteSet={handleDeleteSetFromExercise}
          />
        )}

        {/* Analysis Tab */}
        {activeTab === 'analysis' && (
          <PulseAnalysis
            pulseScore={pulseScore}
            prevPulseScore={prevPulseScore}
            targetPulseScore={targetPulseScore}
            trendPulseScore={trendPulseScore}
            enduranceScore={enduranceScore}
            recoveryScore={recoveryScore}
            cardioLoad={cardioLoad}
            muscleStrain={muscleStrain}
            flexibility={flexibility}
            onAddLissWorkout={handleAddLissWorkout}
          />
        )}

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <PulseGoals
            goals={fitnessGoals}
            onAddGoal={handleAddGoal}
            onUpdateGoalProgress={handleUpdateGoalProgress}
          />
        )}

        {activeTab === 'posture' && (
          <PostureAnalyzer />
        )}

        {activeTab === 'sports' && (
          <SportsAdvisor bodyStats={bodyStats} onSelectSport={handleSelectSport} />
        )}

        {activeTab === 'profile' && (
          <UserProfile
            profileName={profileName}
            setProfileName={setProfileName}
            profileAvatar={profileAvatar}
            setProfileAvatar={setProfileAvatar}
            profileGoal={profileGoal}
            setProfileGoal={setProfileGoal}
            profileActivity={profileActivity}
            setProfileActivity={setProfileActivity}
            profileTheme={profileTheme}
            setProfileTheme={setProfileTheme}
            userAge={userAge}
            setUserAge={setUserAge}
            userGender={userGender}
            setUserGender={setUserGender}
            userHeight={userHeight}
            setUserHeight={setUserHeight}
            userWeight={userWeight}
            setUserWeight={setUserWeight}
            userSleep={userSleep}
            setUserSleep={setUserSleep}
            userStress={userStress}
            setUserStress={setUserStress}
            bodyStats={bodyStats}
            setBodyStats={setBodyStats}
            dailySteps={dailySteps}
            stepGoal={stepGoal}
            waterIntake={waterIntake}
            completedWorkouts={completedWorkouts}
            theme={theme}
          />
        )}
      </main>

      {/* Goal Edit Modal Overlay */}
      {showGoalModal && (
        <div className="modal-overlay active">
          <div className="modal" style={{ maxWidth: '380px' }}>
            <h3 className="modal-title">Change Step Target</h3>
            <p className="modal-subtitle">Configure your daily step goals.</p>
            <div style={{ marginBottom: '1.5rem' }}>
              <input 
                type="number" 
                className="form-input" 
                value={goalInput} 
                onChange={(e) => setGoalInput(parseInt(e.target.value, 10))}
                min="1000" 
                max="50000" 
                step="500" 
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-outline" onClick={() => { playClick(); setShowGoalModal(false); }} style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
              <button className="btn btn-primary" onClick={saveStepGoal} style={{ flex: 1, justifyContent: 'center' }}>Save Target</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Alert */}
      <div className={`toast ${showToast ? 'show' : ''}`}>
        <div className="toast-icon success">✓</div>
        <span>{toastMessage}</span>
      </div>

    </div>
  );
}
