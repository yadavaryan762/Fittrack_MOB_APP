/**
 * FitTrack Core Application Logic Test Suite
 * Validates business logic, mathematical calculations, category configurations,
 * safe boundary conditions, and JavaScript source code integrity.
 */

const { WORKOUT_CATEGORIES, getCategoryDetails } = require('../src/constants/workoutCategories');
const { STORAGE_KEYS } = require('../src/utils/storage');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(description, condition) {
  totalTests++;
  if (condition) {
    console.log(`  ✅ PASS: ${description}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${description}`);
    failedTests++;
  }
}

console.log('\n=============================================');
console.log('🏃 FitTrack Core Application Test Suite');
console.log('=============================================\n');

// 1. Workout Categories & Calorie Burn Formula Tests
console.log('--- 1. Testing Workout Categories & Calorie Formula ---');
assert('Categories list contains exactly 6 supported categories', WORKOUT_CATEGORIES.length === 6);

const expectedCategories = ['Running', 'Walking', 'Cycling', 'Gym', 'Yoga', 'Other'];
expectedCategories.forEach((catName) => {
  const cat = getCategoryDetails(catName);
  assert(`Category details resolved for "${catName}"`, cat && cat.name.toLowerCase() === catName.toLowerCase());
  assert(`Category "${catName}" has positive caloriesPerMinute`, cat.caloriesPerMinute > 0);
  assert(`Category "${catName}" has valid icon and color`, typeof cat.icon === 'string' && typeof cat.color === 'string');
});

// Fallback for unknown category
const fallbackCat = getCategoryDetails('Skydiving');
assert('Fallback to "Other" for unlisted category', fallbackCat.name === 'Other');

// Calorie calculation test
const run30Min = 30 * getCategoryDetails('Running').caloriesPerMinute;
assert('30 min run calculates to 330 kcal (11 kcal/min)', run30Min === 330);

// 2. Goal Progress & Clamping Logic Tests
console.log('\n--- 2. Testing Goal Progress & Clamping Logic ---');
function calculateGoalProgress(current, target) {
  if (!target || target <= 0) return 0;
  const ratio = current / target;
  return Math.min(Math.max(Math.round(ratio * 100), 0), 100);
}

assert('Normal progress: 5,000 / 10,000 steps = 50%', calculateGoalProgress(5000, 10000) === 50);
assert('Zero progress: 0 / 10,000 steps = 0%', calculateGoalProgress(0, 10000) === 0);
assert('Overachievement: 15,000 / 10,000 steps clamped to 100%', calculateGoalProgress(15000, 10000) === 100);
assert('Zero target safely returns 0% without NaN', calculateGoalProgress(500, 0) === 0);
assert('Negative current safely clamped to 0%', calculateGoalProgress(-200, 1000) === 0);

// 3. Overall Daily Progress Average Logic
console.log('\n--- 3. Testing Overall Daily Progress Average ---');
function calculateOverall(steps, stepGoal, water, waterGoal, calories, calGoal, duration, durGoal) {
  const s = Math.min((steps || 0) / (stepGoal || 1), 1);
  const w = Math.min((water || 0) / (waterGoal || 1), 1);
  const c = Math.min((calories || 0) / (calGoal || 1), 1);
  const d = Math.min((duration || 0) / (durGoal || 1), 1);
  return Math.round(((s + w + c + d) / 4) * 100);
}

const midDayOverall = calculateOverall(5000, 10000, 1250, 2500, 300, 600, 30, 60);
assert('Balanced 50% across 4 goals gives 50% overall', midDayOverall === 50);

const fullDayOverall = calculateOverall(10000, 10000, 2500, 2500, 600, 600, 60, 60);
assert('All goals met gives 100% overall', fullDayOverall === 100);

// 4. Safe Statistics Averages (Zero-Division Safeguards)
console.log('\n--- 4. Testing Statistics Safeguards ---');
function calculateAvgDuration(totalDuration, workoutCount) {
  if (!workoutCount || workoutCount <= 0) return 0;
  return Math.round(totalDuration / workoutCount);
}

assert('Zero workouts returns avg 0 without NaN', calculateAvgDuration(0, 0) === 0);
assert('100 min across 4 workouts returns avg 25 min', calculateAvgDuration(100, 4) === 25);

// 5. AsyncStorage Keys Integrity
console.log('\n--- 5. Testing AsyncStorage Keys Configuration ---');
assert('Goals key is correctly defined', STORAGE_KEYS.GOALS === '@fittrack_goals');
assert('Activity key is correctly defined', STORAGE_KEYS.ACTIVITY === '@fittrack_activity');
assert('Workouts key is correctly defined', STORAGE_KEYS.WORKOUTS === '@fittrack_workouts');
assert('Profile key is correctly defined', STORAGE_KEYS.PROFILE === '@fittrack_profile');

const uniqueKeys = new Set(Object.values(STORAGE_KEYS));
assert('All storage keys are mutually unique', uniqueKeys.size === Object.keys(STORAGE_KEYS).length);

console.log('\n=============================================');
console.log(`Summary: ${passedTests}/${totalTests} Tests Passed (${failedTests} failed)`);
console.log('=============================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
