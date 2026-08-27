<<<<<<< HEAD
# Fitness-Tracker
=======
# AuraFit — Premium Fitness & Health Tracker

AuraFit is a visually stunning, glassmorphic React dashboard for tracking athletic metrics, active recovery, and daily wellness. It features simulated smartwatch streaming, real-time biomechanical analysis, and a highly customizable user identity system.

---

## 🌟 Key Features

### 1. 📊 Pulse Dashboard
- **Wellness At a Glance**: Real-time progress trackers for steps, calorie burn, active minutes, and water intake.
- **Completed Logs**: Chronological logs of cardiorespiratory and resistance training sessions.
- **Synchronized Greeting Card**: Greets the user dynamically by name ("Good evening, Diana Prince!") and renders their personalized avatar icon.

### 2. ⌚ Smartwatch Emulator
- **Luxury Brushed-Titanium Casing**: A visually rich virtual smartwatch mock-up simulating high-end wearable hardware.
- **Biometric Streaming**: Generates live heart rate (BPM) calculations and streams casual movements or active workouts.
- **Audio Feedback**: Built-in sound synthesis for click triggers, goal milestones, and start/stop workout alerts.

### 3. 👤 Customizable Athlete Pass
- **Glassmorphic Pass**: An interactive digital membership pass that updates the user's name and goals in real-time.
- **Theme Selection**: Toggle between premium gradients (Sunset Glow, Cyber Wave, Cosmic Mist, Bio Pulse) to skin the athlete pass.
- **Achievements Grid**: Displays earned wellness trophies like *Step Champion*, *Hydration Hero*, *Active Spark*, and *Zen Master* based on daily metrics.

### 4. 🧘 Posture Guard
- **Cervical Strain Protection**: Uses device cameras (emulated/live) to detect alignment and notify users of slouching or head tilts during long screen sessions.

### 5. 🏆 Sports Advisor
- **AI-Powered Recommendation**: Evaluates BMI, body fat percentage, and BMR to suggest tailored sports activities (e.g. swimming, rowing, weightlifting).

---

## 🛠️ Tech Stack

- **Framework**: React 19 (Vite template)
- **Styling**: Vanilla CSS (Tailored glassmorphism, responsive grids, dark/light theme variables)
- **Icons**: Lucide React
- **Data Persistence**: Caches all profile states and metrics inside browser `localStorage`.
- **Sound**: Web Audio API-synthesized sound effects.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/aurafit.git
   cd aurafit
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173/` to view the application.

---

## 📦 Project Structure

```
aurafit/
├── src/
│   ├── components/            # Dedicated feature components
│   │   ├── BodyAnalyzer.jsx   # Body health & Macros calculator
│   │   ├── PostureAnalyzer.js # Posture Guard camera console
│   │   ├── SmartwatchEmulator.jsx # Wearable mockup interface
│   │   ├── SportsAdvisor.jsx  # Personal athletic guide
│   │   ├── UserProfile.jsx    # Glassmorphic Pass & settings
│   │   └── ...
│   ├── utils/
│   │   └── audio.js           # Sound synthesis helpers
│   ├── App.jsx                # Main entrypoint, navigation & global states
│   ├── index.css              # Custom styling system and tokens
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
>>>>>>> 56d2e7a (feat: Add User Profile, state sync, caching persistence, and project README)
