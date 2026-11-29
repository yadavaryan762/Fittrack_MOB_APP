# FitTrack – Fitness and Activity Tracker Mobile Application

FitTrack is a cross-platform mobile fitness and activity tracking application built with **React Native** and **Expo**. Designed with a clean, minimal interface and an emerald health theme, FitTrack enables users to monitor daily physical movement, record hydration intake, log structured workouts, analyze weekly trends through visual charts, and persist all data locally without needing a backend server or external database.

---

## 📌 Project Overview

- **Project Title:** FitTrack – Fitness and Activity Tracker
- **Framework:** React Native (0.88+) with Expo (SDK 58)
- **Programming Language:** JavaScript (ES6+) — pure vanilla JS (no TypeScript)
- **Architecture:** Offline-First, Component-Driven with React Context State Management
- **Persistence:** Local Storage via `@react-native-async-storage/async-storage`
- **Navigation:** `@react-navigation/bottom-tabs` & `@react-navigation/native`
- **Submission Date:** 29 November 2026

---

## 📱 Core Application Features

### A. Dashboard (Home Screen)
- **Personalized Header:** Welcomes the user by their dynamic profile name with real-time formatted date (e.g. *"Sunday, Nov 29"*).
- **Hero Daily Goal Progress:** Visual summary card calculating the average percentage completion across all 4 daily health targets.
- **1-Tap Quick Actions Bar:**
  - `Log Workout`: Instantly opens the workout logging dialog directly from the dashboard.
  - `Add Water`: Fast-adds 250ml (1 standard glass) with immediate progress feedback.
  - `Log Steps`: Quick-adds 1,000 steps with instant visual updates.
- **2×2 Metrics Grid:** Clean, elevated stat cards for **Steps**, **Calories**, **Water**, and **Workout Duration** featuring progress bars and goal comparisons.
- **Recent Workouts Preview:** Shows the user's latest 3 logged workouts with category indicators, active durations, and energy burn totals.

### B. Daily Activity Tracking (Activity Screen)
- **Segmented View Switcher:** Seamlessly toggles between the **Daily Tracker** and **Workout History** views.
- **Step Tracking:**
  - Current steps vs. daily step goal counter with percentage completion bar.
  - Quick-increment chips (`+500`, `+1,000`, `+2,500` steps).
  - Manual entry modal (`ManualEntryModal`) to input an exact recorded step count.
- **Hydration Tracking:**
  - Dual measurement display in milliliters (ml) and standard glasses (250 ml = 1 glass).
  - 1-tap quick add buttons (`+250 ml Glass`, `+500 ml Bottle`, `-250 ml Undo`).
  - Custom amount modal for precise water logging.
- **Active Calorie Burn Tracking:**
  - Active energy burn tracker against the user's daily calorie expenditure target.
  - Quick additions (`+100 kcal`, `+250 kcal`) and manual total adjustment.
- **Daily Target Badges:** 4 dynamic status badges (`Steps`, `Water`, `Calories`, `Duration`) that turn into green checkmarks when completed.
- **Reset Option:** "Reset Today's Numbers" button protected by a native confirmation prompt.

### C. Workout Management
- **Interactive Workout Form (`WorkoutFormModal`):**
  - Workout title input.
  - Category selector with custom theme icons: **Running**, **Walking**, **Cycling**, **Gym**, **Yoga**, and **Other**.
  - Duration in minutes.
  - Estimated calories burned with an **auto-estimate helper** based on workout intensity per minute.
  - Date selector (defaults to current date `YYYY-MM-DD`).
  - Optional multi-line workout notes.
  - Form validation preventing empty titles and non-positive numbers.
- **Edit & Delete Workouts (`WorkoutCard`):**
  - **Edit:** Pre-populates the modal to modify any existing workout record.
  - **Delete:** Native confirmation dialog (`Alert.alert`) preventing accidental record deletion.
- **Automatic Metric Synchronization:** Logging or editing a workout immediately reflects in today's active duration and calories on the dashboard.

### D. Activity History
- **Chronological Activity Feed:** Clean, reverse-chronological list of all logged sessions.
- **Category Filter Chips:** 1-tap filters (`All`, `Running`, `Walking`, `Cycling`, `Gym`, `Yoga`, `Other`).
- **Summary Metrics Strip:** Displays Total Workouts count, Total Active Minutes, and Total Calories Burned.
- **Empty State:** Friendly graphic and action button prompting the user to record their first session.

### E. Statistics & Analytics (Statistics Screen)
- **7-Day Interactive Activity Trend (`WeeklyBarChart`):**
  - Visual day-by-day bar chart (Monday to Sunday) built purely with React Native Views (no external chart libraries).
  - Metric toggle between **Active Time (minutes)** and **Calories Burned (kcal)**.
  - Highlights today's day of the week with an emerald marker.
- **Workout Category Distribution (`CategoryBreakdown`):**
  - Proportional horizontal progress bars showing time and session distribution across workout types.
- **2×2 Weekly KPI Grid (`StatOverviewCard`):**
  - Total Calories Burned.
  - Total Active Duration.
  - Workout Frequency (sessions logged).
  - Average Session Duration (minutes/workout) with zero-division safety.
- **Today's Goal Fulfillment Status:** High-level summary of today's health targets.

### F. Profile & Settings (Profile Screen)
- **User Profile Card:** Displays avatar, user name, email, fitness level badge, and primary workout focus.
- **Edit Profile Modal (`EditProfileModal`):** Modify name, email, fitness level (`Beginner`, `Intermediate`, `Advanced`), and favorite sport.
- **Daily Goals Setting (`GoalSettingModal`):** Adjust daily target numbers for steps, water, calories, and exercise duration.
- **Fitness Preferences:** Toggle daily reminder notifications and review metric units.
- **Offline Data Storage:** Displays the number of stored workouts and AsyncStorage persistence status.
- **Data Management (Danger Zone):**
  - Reset Today's Activity.
  - Clear All Application Data (resets AsyncStorage to factory defaults with confirmation).

---

## 🛠️ Technology Stack & Architectural Decisions

| Layer / Technology | Choice | Rationale |
|---|---|---|
| **Framework** | **React Native** (0.88+) | Cross-platform native mobile performance for iOS and Android. |
| **Toolchain** | **Expo** (SDK 58) | Modern build tooling, asset management, and development server. |
| **Language** | **JavaScript (ES6+)** | Beginner-friendly, easy to explain during college viva examinations. |
| **Navigation** | **React Navigation 7** | Declarative bottom tab routing (`@react-navigation/bottom-tabs`). |
| **State Management** | **React Context API** | Pure React (`createContext`, `useContext`) — zero third-party dependencies (no Redux/Zustand overhead). |
| **Local Storage** | **AsyncStorage** | Lightweight, asynchronous, persistent key-value storage surviving app reboots. |
| **Icons** | **@expo/vector-icons** | Crisp, scalable Ionicons across all UI cards and tabs. |
| **Visual Charts** | **Pure React Native Layout** | Flexbox-driven bar charts and progress indicators with 0% dependency break risk. |

---

## 📂 Project Directory Structure

```text
FitTrack/
├── assets/                                # Adaptive icons, splash images, and favicon
├── scripts/
│   └── verifyApp.js                       # Comprehensive automated business logic test suite
├── src/
│   ├── components/
│   │   ├── activity/                      # Activity tracking UI widgets
│   │   │   ├── CalorieTrackerCard.js      # Active calorie tracking card
│   │   │   ├── GoalSettingModal.js        # Daily fitness targets editing dialog
│   │   │   ├── ManualEntryModal.js        # Reusable numeric keypad dialog
│   │   │   ├── StepTrackerCard.js         # Daily steps tracking card
│   │   │   └── WaterTrackerCard.js        # Hydration intake card (ml & glasses)
│   │   ├── common/                        # Reusable foundational components
│   │   │   ├── Button.js                  # Multi-variant button (primary, secondary, outline)
│   │   │   ├── Card.js                    # Rounded elevated card container
│   │   │   ├── Header.js                  # Dashboard header with greeting & date
│   │   │   └── ProgressBar.js             # Proportional fill progress bar
│   │   ├── dashboard/                     # Dashboard widgets
│   │   │   ├── GoalProgressCard.js        # Hero daily goal overview card
│   │   │   ├── QuickActions.js            # 1-tap logging action chips
│   │   │   ├── RecentActivityItem.js      # List item for recent workouts
│   │   │   └── StatCard.js                # 2x2 metric stat card
│   │   ├── profile/                       # Profile widgets
│   │   │   └── EditProfileModal.js        # Profile info & preferences dialog
│   │   ├── statistics/                    # Visual analytics widgets
│   │   │   ├── CategoryBreakdown.js       # Horizontal distribution bars by category
│   │   │   ├── StatOverviewCard.js        # 2x2 weekly KPI summary grid
│   │   │   └── WeeklyBarChart.js          # 7-day bar chart with Time/Calories toggle
│   │   └── workout/                       # Workout management widgets
│   │       ├── WorkoutCard.js             # Workout item with Edit & Delete actions
│   │       ├── WorkoutFormModal.js        # Form dialog for logging & editing workouts
│   │       └── WorkoutHistoryView.js      # Chronological list with category filtering
│   ├── constants/
│   │   ├── theme.js                       # Emerald palette, typography, spacing, radius
│   │   └── workoutCategories.js           # 6 workout categories, icons, and burn rates
│   ├── context/
│   │   ├── ActivityContext.js             # Global state for daily activity, goals & persistence
│   │   ├── ProfileContext.js              # Global state for user profile & settings
│   │   └── WorkoutContext.js              # Global state for workouts CRUD & history
│   ├── navigation/
│   │   └── AppNavigator.js                # Bottom tab navigator configuration
│   ├── screens/
│   │   ├── HomeScreen.js                  # Fitness dashboard view
│   │   ├── ActivityScreen.js              # Daily tracker and workout history view
│   │   ├── StatisticsScreen.js            # Weekly analytics and trends view
│   │   └── ProfileScreen.js               # Profile, goals, and settings view
│   └── utils/
│       └── storage.js                     # AsyncStorage helper functions & keys
├── App.js                                 # Root component with providers & navigation
├── app.json                               # Expo configuration and metadata
├── package.json                           # Dependencies and scripts (including npm test)
└── README.md                              # Complete documentation
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/)
- [Expo Go](https://expo.dev/go) app installed on your physical mobile device (Android or iOS)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yadavaryan762/Fittrack_MOB_APP.git
   cd Fittrack_MOB_APP
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Run the core verification test suite:**
   ```bash
   npm test
   ```
   *(Validates 35 core test cases covering calculation formulas, boundaries, and AsyncStorage schemas).*

4. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

5. **Run the app:**
   - **Physical Device:** Open **Expo Go** on Android (scan QR code) or the **Camera** app on iOS.
   - **Android Emulator:** Press `a` in the terminal.
   - **iOS Simulator:** Press `i` in the terminal.

---

## 🎨 Design System

- **Primary Accent:** Emerald Green (`#059669` / `#10B981`)
- **Background Neutral:** Slate Clean Neutral (`#F8FAFC`)
- **Cards & Surfaces:** Pure White (`#FFFFFF`) with `#E2E8F0` border and subtle elevation
- **Typography:**
  - Primary Headings: Deep Charcoal (`#0F172A`)
  - Subtitles & Body: Slate Gray (`#475569`)
  - Timestamps & Muted: Cool Gray (`#94A3B8`)
- **Metric Palette:**
  - 🚶 **Steps:** Emerald (`#10B981`)
  - 🔥 **Calories:** Energetic Orange (`#F97316`)
  - 💧 **Water:** Hydration Cyan (`#0EA5E9`)
  - ⏱️ **Duration:** Soft Purple (`#8B5CF6`)

---

## 📅 5-Day Development Schedule & Git History

All commits were developed incrementally following the planned 5-day schedule:

| Day / Date | Focus Milestone | Planned Commits | Status |
|---|---|---|:---:|
| **Day 1**<br>25 Nov 2026 | Project initialization & UI foundation | `chore: initialize fitness tracker project`<br>`feat: create app navigation and screen structure`<br>`feat: build fitness dashboard UI` | ✅ Complete |
| **Day 2**<br>26 Nov 2026 | Daily fitness tracking | `feat: add daily fitness goal tracking`<br>`feat: implement steps and water tracking`<br>`feat: display daily progress summary` | ✅ Complete |
| **Day 3**<br>27 Nov 2026 | Workout management & history | `feat: add workout logging functionality`<br>`feat: implement workout edit and delete`<br>`feat: add activity history` | ✅ Complete |
| **Day 4**<br>28 Nov 2026 | Statistics & local persistence | `feat: add weekly fitness statistics`<br>`feat: implement local data persistence`<br>`feat: add profile and fitness settings`<br>`style: polish application UI` | ✅ Complete |
| **Day 5**<br>29 Nov 2026 | Testing, docs & finalization | `test: verify core application functionality`<br>`docs: add project documentation`<br>`fix: resolve final application issues` | ✅ Complete |

---

## 🎓 College Viva & Oral Examination Guide

### Q1: Why did you use React Context instead of Redux or Zustand?
> **Answer:** React Context is built directly into React core (`createContext`, `useContext`) and eliminates the need for heavy external dependencies. For an offline mobile fitness tracker, our state involves daily activity metrics, workout history, and user settings. React Context keeps the bundle lightweight, avoids boilerplate, and is easy to explain and debug.

### Q2: How does data persistence work without an external database?
> **Answer:** FitTrack uses `@react-native-async-storage/async-storage`, an asynchronous unencrypted key-value store native to mobile platforms (backed by SQLite/SharedPreferences on Android and SQLite/UserDefaults on iOS). Data is serialized to JSON strings when state updates and loaded into context state when the app launches.

### Q3: How do you prevent division by zero or NaN errors in your calculations?
> **Answer:** All progress calculation functions use fallback defaults (e.g., `(current / (goal || 1))`) and are clamped between 0% and 100% using `Math.min(Math.max(val, 0), 100)`. Average duration calculations check if `workoutCount > 0` before dividing.

### Q4: How is responsive layout handled across different mobile screen sizes?
> **Answer:** The app uses Flexbox layouts (`flexDirection`, `flex: 1`, `alignItems`), percentages for progress bars, and `SafeAreaView` from `react-native-safe-area-context` to safely handle device notches, status bars, and navigation home indicators on both iOS and Android.

---

## 📄 License

This project is open-source and available under the [MIT License](file:///Users/aryanyadav/Mobile-App-AD/LICENSE).
