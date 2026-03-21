import { useState, useEffect } from "react";

// --- WARM-UP (same for every session, 5-7 min) ---
const WARMUP = [
  { phase: "Phase 1 — Get Moving (2 min)", exercises: [
    { name: "Marching in Place", duration: "30 sec", cue: "Lift knees to hip height, pump arms naturally" },
    { name: "Jumping Jacks (or Step Jacks)", duration: "30 sec", cue: "Low impact: step side to side with arms overhead" },
    { name: "High Knees", duration: "30 sec", cue: "Drive knees up, stay light on your feet" },
    { name: "Butt Kicks", duration: "30 sec", cue: "Kick heels toward glutes at a light jog pace" },
  ]},
  { phase: "Phase 2 — Joint Mobility (2 min)", exercises: [
    { name: "Arm Circles (forward & back)", duration: "30 sec", cue: "Start small, gradually widen the circles" },
    { name: "Hip Circles", duration: "30 sec", cue: "Hands on hips, circle in both directions" },
    { name: "Leg Swings (front to back)", duration: "30 sec", cue: "Hold a wall for balance, swing each leg 10 times" },
    { name: "Leg Swings (side to side)", duration: "30 sec", cue: "Cross the body, swing each leg 10 times" },
  ]},
  { phase: "Phase 3 — Muscle Activation (1-2 min)", exercises: [
    { name: "Bodyweight Squats", duration: "10 reps", cue: "Slow and controlled, full depth" },
    { name: "Glute Bridges", duration: "10 reps", cue: "Squeeze glutes hard at the top, hold 1 sec" },
    { name: "Inchworms", duration: "5 reps", cue: "Walk hands out to plank, walk back, stand up" },
    { name: "Cat-Cow Stretch", duration: "8 reps", cue: "On all fours, arch and round your spine slowly" },
  ]},
];

const COOLDOWN_TEXT = "Stretch hamstrings, quads, hip flexors, chest, and shoulders. Hold each stretch 20\u201330 seconds with steady breathing.";

// --- EXERCISE FORM GUIDES ---
const FORM = {
  gobletSquats: {
    howTo: "Hold the kettlebell at your chest with both hands. Squat until thighs are parallel to the floor, then drive back up through your heels.",
    tips: "Keep your weight in your heels and chest lifted. Keep your elbows inside your knees at the bottom. Go as low as comfortable while maintaining good form.",
  },
  pushUpsKnees: {
    howTo: "Start on your knees with hands slightly wider than shoulders. Lower your chest toward the floor with elbows at roughly 45 degrees, then press back up. Keep your core tight throughout.",
    tips: "Maintain a straight line from head to knees. Don\u2019t let your hips sag or pike up. Work toward full push-ups as you get stronger.",
  },
  pushUpsFull: {
    howTo: "Start in a high plank position, hands slightly wider than shoulders. Lower your chest toward the floor with elbows at roughly 45 degrees, then press back up. Keep your core tight throughout.",
    tips: "Maintain a straight line from head to heels. Don\u2019t let your hips sag or pike up. If full push-ups are too challenging, drop to knees for remaining reps.",
  },
  deadlifts: {
    howTo: "Stand hip-width apart, kettlebell on the floor. Hinge at the hips with a flat back, grab the bell, and stand tall by squeezing your glutes.",
    tips: "Keep the kettlebell close to your body. Your back should stay flat \u2014 think of pushing your hips back, not bending forward. Squeeze your glutes hard at the top.",
  },
  rows: {
    howTo: "Hinge forward with a flat back. Pull the kettlebell toward your hip, squeeze your shoulder blade, then lower with control.",
    tips: "Keep your elbow close to your body. Don\u2019t rotate your torso \u2014 keep hips and shoulders square. Squeeze at the top for a count before lowering.",
  },
  gluteBridges: {
    howTo: "Lie on your back, feet flat on the floor, knees bent. Drive your hips up by squeezing your glutes. Hold at the top, then lower slowly.",
    tips: "Push through your heels, not your toes. Squeeze your glutes hard at the top. Your body should form a straight line from shoulders to knees.",
  },
  gluteBridgesKB: {
    howTo: "Lie on your back, feet flat, drive hips up by squeezing glutes. Place the kettlebell on your hips for added resistance. Hold at the top, then lower slowly.",
    tips: "Hold the kettlebell securely with both hands. Push through your heels. Squeeze glutes hard at the top.",
  },
  sumoSquats: {
    howTo: "Wide stance, toes pointed out. Hold the kettlebell between your legs and squat deep, keeping your chest up.",
    tips: "Keep your knees tracking over your toes. Stay upright through your torso. This targets inner thighs and glutes. Squeeze glutes as you stand up.",
  },
  reverseLunges: {
    howTo: "Stand tall, step one foot backward and lower your back knee toward the floor. Keep your front knee over your ankle. Push through your front foot to return to standing.",
    tips: "Keep your torso upright. Don\u2019t let your front knee go past your toes. Take a big enough step back so both knees form roughly 90-degree angles.",
  },
  wallSit: {
    howTo: "Stand with your back against a wall, slide down until your thighs are parallel to the floor (or as close as comfortable). Hold the position.",
    tips: "Keep your back flat against the wall. Your knees should be at 90 degrees. Don\u2019t push your knees forward past your toes. Breathe steadily.",
  },
  overheadPress: {
    howTo: "Clean the kettlebell to your shoulder, then press straight overhead. Keep your core braced to avoid arching your back.",
    tips: "Exhale as you press up. Keep your wrist straight and the kettlebell balanced. Don\u2019t lean back \u2014 brace your core and squeeze your glutes.",
  },
  halo: {
    howTo: "Hold the kettlebell by the horns at chest height and slowly circle it around your head in a controlled motion.",
    tips: "Keep the circle tight and controlled. Your head stays still \u2014 the kettlebell moves around it. Engage your core throughout. Go in both directions.",
  },
  tricepDips: {
    howTo: "Place your hands on the edge of a sturdy chair, fingers forward. Extend your legs out (or bend knees for easier). Lower your body by bending elbows to roughly 90 degrees, then press back up.",
    tips: "Keep your back close to the chair. Don\u2019t let your shoulders shrug up to your ears. Go only as low as comfortable.",
  },
  plankHold: {
    howTo: "Start in a forearm plank position. Maintain a straight line from head to heels. Engage your core throughout \u2014 don\u2019t let your hips sag or pike.",
    tips: "Breathe normally \u2014 don\u2019t hold your breath. Squeeze your glutes and quads. If forearm plank is too hard, try from your knees.",
  },
  singleLegGluteBridge: {
    howTo: "Lie on your back with knees bent. Extend one leg straight up or out in front. Drive your hips up using the planted foot, squeezing your glute. Lower slowly and repeat.",
    tips: "Keep your hips level \u2014 don\u2019t let them rotate. Push through your heel. Switch sides after completing all reps on one leg.",
  },
  bulgarianSplitSquat: {
    howTo: "Rear foot elevated on a chair or step. Lower your back knee toward the floor while keeping your front knee over your ankle.",
    tips: "Keep your torso upright. Most of your weight should be on your front foot. Don\u2019t let your front knee go past your toes. Hold the kettlebell at your chest for added resistance.",
  },
  sidePlank: {
    howTo: "Lie on your side, prop yourself up on your forearm with elbow under your shoulder. Stack your feet and lift your hips to form a straight line from head to heels. Hold.",
    tips: "Engage your core and squeeze your top hip up. Don\u2019t let your hips sag. If too hard, drop your bottom knee to the ground. Breathe steadily.",
  },
};

// --- WORKOUT DEFINITIONS (4 weeks x 3 days) ---
const WORKOUTS = {
  // WEEK 1 — Foundation
  week1_day1: {
    name: "Full Body", weekLabel: "Week 1 \u2014 Foundation", dayLabel: "Day 1",
    color: "#C2410C", bg: "#FFF7ED", border: "#FED7AA",
    rounds: 3, restExercises: "45\u201360 sec", restRounds: "90 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "10", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "Push-Ups (knees ok)", reps: "8", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsKnees },
      { name: "KB Deadlifts", reps: "10", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Rows (each side)", reps: "8", muscles: "Back, Biceps", ...FORM.rows },
      { name: "Glute Bridges", reps: "12", muscles: "Glutes, Hamstrings", ...FORM.gluteBridges },
      { name: "Plank Hold", reps: "20 sec", muscles: "Core, Shoulders", ...FORM.plankHold },
    ],
  },
  week1_day2: {
    name: "Lower Body Focus", weekLabel: "Week 1 \u2014 Foundation", dayLabel: "Day 2",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    rounds: 3, restExercises: "45\u201360 sec", restRounds: "90 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "10", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "KB Deadlifts", reps: "10", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Sumo Squats", reps: "10", muscles: "Inner Thighs, Glutes", ...FORM.sumoSquats },
      { name: "Reverse Lunges (each leg)", reps: "8", muscles: "Quads, Glutes, Balance", ...FORM.reverseLunges },
      { name: "Glute Bridges", reps: "12", muscles: "Glutes, Hamstrings", ...FORM.gluteBridges },
      { name: "Wall Sit", reps: "20 sec", muscles: "Quads, Core", ...FORM.wallSit },
    ],
  },
  week1_day3: {
    name: "Upper Body Focus", weekLabel: "Week 1 \u2014 Foundation", dayLabel: "Day 3",
    color: "#2563EB", bg: "#EFF6FF", border: "#BFDBFE",
    rounds: 3, restExercises: "45\u201360 sec", restRounds: "90 sec",
    exercises: [
      { name: "Push-Ups (knees ok)", reps: "8", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsKnees },
      { name: "KB Rows (each side)", reps: "8", muscles: "Back, Biceps", ...FORM.rows },
      { name: "KB Overhead Press (each)", reps: "8", muscles: "Shoulders, Triceps", ...FORM.overheadPress },
      { name: "KB Halo (each direction)", reps: "8", muscles: "Shoulders, Core", ...FORM.halo },
      { name: "Tricep Dips (on chair)", reps: "8", muscles: "Triceps, Shoulders", ...FORM.tricepDips },
      { name: "Plank Hold", reps: "20 sec", muscles: "Core, Shoulders", ...FORM.plankHold },
    ],
  },

  // WEEK 2 — Building Volume
  week2_day1: {
    name: "Full Body", weekLabel: "Week 2 \u2014 Building Volume", dayLabel: "Day 1",
    color: "#C2410C", bg: "#FFF7ED", border: "#FED7AA",
    rounds: 3, restExercises: "40\u201360 sec", restRounds: "90 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "12", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "Push-Ups", reps: "10", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsKnees },
      { name: "KB Deadlifts", reps: "12", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Rows (each side)", reps: "10", muscles: "Back, Biceps", ...FORM.rows },
      { name: "Glute Bridges (KB on hips)", reps: "15", muscles: "Glutes, Hamstrings", ...FORM.gluteBridgesKB },
      { name: "Plank Hold", reps: "30 sec", muscles: "Core, Shoulders", ...FORM.plankHold },
    ],
  },
  week2_day2: {
    name: "Lower Body Focus", weekLabel: "Week 2 \u2014 Building Volume", dayLabel: "Day 2",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    rounds: 3, restExercises: "40\u201360 sec", restRounds: "90 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "12", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "KB Deadlifts", reps: "12", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Sumo Squats", reps: "12", muscles: "Inner Thighs, Glutes", ...FORM.sumoSquats },
      { name: "Reverse Lunges (each leg)", reps: "10", muscles: "Quads, Glutes, Balance", ...FORM.reverseLunges },
      { name: "Single-Leg Glute Bridge (each)", reps: "10", muscles: "Glutes, Balance", ...FORM.singleLegGluteBridge },
      { name: "Wall Sit", reps: "30 sec", muscles: "Quads, Core", ...FORM.wallSit },
    ],
  },
  week2_day3: {
    name: "Upper Body Focus", weekLabel: "Week 2 \u2014 Building Volume", dayLabel: "Day 3",
    color: "#2563EB", bg: "#EFF6FF", border: "#BFDBFE",
    rounds: 3, restExercises: "40\u201360 sec", restRounds: "90 sec",
    exercises: [
      { name: "Push-Ups", reps: "10", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsKnees },
      { name: "KB Rows (each side)", reps: "10", muscles: "Back, Biceps", ...FORM.rows },
      { name: "KB Overhead Press (each)", reps: "10", muscles: "Shoulders, Triceps", ...FORM.overheadPress },
      { name: "KB Halo (each direction)", reps: "10", muscles: "Shoulders, Core", ...FORM.halo },
      { name: "Tricep Dips (on chair)", reps: "10", muscles: "Triceps, Shoulders", ...FORM.tricepDips },
      { name: "Plank Hold", reps: "30 sec", muscles: "Core, Shoulders", ...FORM.plankHold },
    ],
  },

  // WEEK 3 — Stepping It Up
  week3_day1: {
    name: "Full Body", weekLabel: "Week 3 \u2014 Stepping It Up", dayLabel: "Day 1",
    color: "#C2410C", bg: "#FFF7ED", border: "#FED7AA",
    rounds: 4, restExercises: "30\u201345 sec", restRounds: "60 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "12", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "Push-Ups (full)", reps: "10", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsFull },
      { name: "KB Deadlifts", reps: "12", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Rows (each side)", reps: "12", muscles: "Back, Biceps", ...FORM.rows },
      { name: "Glute Bridges (KB on hips)", reps: "15", muscles: "Glutes, Hamstrings", ...FORM.gluteBridgesKB },
      { name: "Plank Hold", reps: "35 sec", muscles: "Core, Shoulders", ...FORM.plankHold },
    ],
  },
  week3_day2: {
    name: "Lower Body Focus", weekLabel: "Week 3 \u2014 Stepping It Up", dayLabel: "Day 2",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    rounds: 4, restExercises: "30\u201345 sec", restRounds: "60 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "14", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "KB Deadlifts", reps: "12", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Sumo Squats", reps: "14", muscles: "Inner Thighs, Glutes", ...FORM.sumoSquats },
      { name: "Bulgarian Split Squat (each)", reps: "8", muscles: "Quads, Glutes, Balance", ...FORM.bulgarianSplitSquat },
      { name: "Single-Leg Glute Bridge (each)", reps: "12", muscles: "Glutes, Balance", ...FORM.singleLegGluteBridge },
      { name: "Wall Sit", reps: "40 sec", muscles: "Quads, Core", ...FORM.wallSit },
    ],
  },
  week3_day3: {
    name: "Upper Body Focus", weekLabel: "Week 3 \u2014 Stepping It Up", dayLabel: "Day 3",
    color: "#2563EB", bg: "#EFF6FF", border: "#BFDBFE",
    rounds: 4, restExercises: "30\u201345 sec", restRounds: "60 sec",
    exercises: [
      { name: "Push-Ups (full)", reps: "12", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsFull },
      { name: "KB Rows (each side)", reps: "12", muscles: "Back, Biceps", ...FORM.rows },
      { name: "KB Overhead Press (each)", reps: "10", muscles: "Shoulders, Triceps", ...FORM.overheadPress },
      { name: "KB Halo (each direction)", reps: "10", muscles: "Shoulders, Core", ...FORM.halo },
      { name: "Tricep Dips (on chair)", reps: "12", muscles: "Triceps, Shoulders", ...FORM.tricepDips },
      { name: "Side Plank (each side)", reps: "20 sec", muscles: "Obliques, Core", ...FORM.sidePlank },
    ],
  },

  // WEEK 4 — Peak Week
  week4_day1: {
    name: "Full Body", weekLabel: "Week 4 \u2014 Peak Week", dayLabel: "Day 1",
    color: "#C2410C", bg: "#FFF7ED", border: "#FED7AA",
    rounds: 4, restExercises: "30 sec", restRounds: "60 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "15", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "Push-Ups (full)", reps: "12", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsFull },
      { name: "KB Deadlifts", reps: "15", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Rows (each side)", reps: "12", muscles: "Back, Biceps", ...FORM.rows },
      { name: "Glute Bridges (KB on hips)", reps: "20", muscles: "Glutes, Hamstrings", ...FORM.gluteBridgesKB },
      { name: "Plank Hold", reps: "45 sec", muscles: "Core, Shoulders", ...FORM.plankHold },
    ],
  },
  week4_day2: {
    name: "Lower Body Focus", weekLabel: "Week 4 \u2014 Peak Week", dayLabel: "Day 2",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    rounds: 4, restExercises: "30 sec", restRounds: "60 sec",
    exercises: [
      { name: "KB Goblet Squats", reps: "15", muscles: "Quads, Glutes, Core", ...FORM.gobletSquats },
      { name: "KB Deadlifts", reps: "15", muscles: "Hamstrings, Glutes, Lower Back", ...FORM.deadlifts },
      { name: "KB Sumo Squats", reps: "15", muscles: "Inner Thighs, Glutes", ...FORM.sumoSquats },
      { name: "Bulgarian Split Squat (each)", reps: "10", muscles: "Quads, Glutes, Balance", ...FORM.bulgarianSplitSquat },
      { name: "Single-Leg Glute Bridge (each)", reps: "12", muscles: "Glutes, Balance", ...FORM.singleLegGluteBridge },
      { name: "Wall Sit", reps: "45 sec", muscles: "Quads, Core", ...FORM.wallSit },
    ],
  },
  week4_day3: {
    name: "Upper Body Focus", weekLabel: "Week 4 \u2014 Peak Week", dayLabel: "Day 3",
    color: "#2563EB", bg: "#EFF6FF", border: "#BFDBFE",
    rounds: 4, restExercises: "30 sec", restRounds: "60 sec",
    exercises: [
      { name: "Push-Ups (full)", reps: "15", muscles: "Chest, Shoulders, Triceps", ...FORM.pushUpsFull },
      { name: "KB Rows (each side)", reps: "12", muscles: "Back, Biceps", ...FORM.rows },
      { name: "KB Overhead Press (each)", reps: "12", muscles: "Shoulders, Triceps", ...FORM.overheadPress },
      { name: "KB Halo (each direction)", reps: "12", muscles: "Shoulders, Core", ...FORM.halo },
      { name: "Tricep Dips (on chair)", reps: "15", muscles: "Triceps, Shoulders", ...FORM.tricepDips },
      { name: "Side Plank (each side)", reps: "30 sec", muscles: "Obliques, Core", ...FORM.sidePlank },
    ],
  },
};

const WEEK_NAMES = ["Foundation", "Building Volume", "Stepping It Up", "Peak Week"];

const TIPS = [
  { icon: "\uD83D\uDD25", title: "Why Warm Up?", text: "A good warm-up raises your heart rate, increases blood flow to your muscles, improves joint mobility, and prepares your nervous system. Never skip it \u2014 even 3 minutes is better than jumping straight into heavy lifts!" },
  { icon: "\uD83C\uDFCB\uFE0F", title: "Equipment", text: "You need just 1 kettlebell (10\u201320 lbs) and an exercise mat. Start with a weight that\u2019s challenging but allows good form. After completing all 4 weeks, restart with a heavier kettlebell." },
  { icon: "\uD83D\uDCAA", title: "Progression", text: "Reps and rounds increase each week. Weeks 1\u20132: 3 rounds. Weeks 3\u20134: 4 rounds. Rest times decrease as you get stronger. Focus on controlled movements \u2014 quality over quantity." },
  { icon: "\u2B50", title: "Tips for Success", text: "Track your workouts! Note your weights, reps, and how you felt. Stay hydrated, eat enough protein, and prioritize sleep. Consistency beats intensity \u2014 showing up 3 times a week matters more than one all-out session." },
];

const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const buildCalendar = () => {
  const weeks = [];
  let d = new Date(2026, 2, 23); // Mar 23, 2026 (Monday)
  for (let wk = 1; wk <= 4; wk++) {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const dow = d.getDay();
      let type = "rest";
      let workoutKey = null;
      if (dow === 1) { type = "workout"; workoutKey = `week${wk}_day1`; }
      else if (dow === 3) { type = "workout"; workoutKey = `week${wk}_day2`; }
      else if (dow === 5) { type = "workout"; workoutKey = `week${wk}_day3`; }
      const wo = workoutKey ? WORKOUTS[workoutKey] : null;
      days.push({
        date: new Date(d), dayName: DAYS[dow], type, workoutKey,
        done: false, notes: "",
        warmupDone: false,
        cooldownDone: false,
        exercises: wo ? wo.exercises.map(ex => ({
          name: ex.name,
          sets: Array.from({ length: wo.rounds }, () => ({ done: false })),
          done: false,
        })) : null,
      });
      d.setDate(d.getDate() + 1);
    }
    weeks.push({ week: wk, weekName: WEEK_NAMES[wk - 1], days });
    wk; // wk incremented by for loop
  }
  return weeks;
};

const STORAGE_KEY = "harold_workout_kettlebell_data";
const saveData = (data) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {} };
const loadData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    parsed.forEach(w => w.days.forEach(d => { d.date = new Date(d.date); }));
    return parsed;
  } catch { return null; }
};

const fmtDate = d => `${MONTHS[d.getMonth()]} ${d.getDate()}`;

const ytSearch = (name) => `https://www.youtube.com/results?search_query=${encodeURIComponent(name + " form tutorial")}`;

export default function Tracker() {
  const [data, setData] = useState(() => loadData() || buildCalendar());
  const [selWeek, setSelWeek] = useState(1);
  const [selDay, setSelDay] = useState(null);
  const [expandedEx, setExpandedEx] = useState(null);
  const [showWarmup, setShowWarmup] = useState(false);
  const [showCooldown, setShowCooldown] = useState(false);

  useEffect(() => { saveData(data); }, [data]);

  const week = data[selWeek - 1];

  const cloneData = (prev) => {
    const n = JSON.parse(JSON.stringify(prev));
    n.forEach(w => w.days.forEach(d => { d.date = new Date(d.date); }));
    return n;
  };

  const toggleDayDone = (dayIdx) => {
    setData(prev => { const n = cloneData(prev); n[selWeek-1].days[dayIdx].done = !n[selWeek-1].days[dayIdx].done; return n; });
  };
  const toggleWarmupDone = (dayIdx) => {
    setData(prev => { const n = cloneData(prev); n[selWeek-1].days[dayIdx].warmupDone = !n[selWeek-1].days[dayIdx].warmupDone; return n; });
  };
  const toggleCooldownDone = (dayIdx) => {
    setData(prev => { const n = cloneData(prev); n[selWeek-1].days[dayIdx].cooldownDone = !n[selWeek-1].days[dayIdx].cooldownDone; return n; });
  };
  const toggleSetDone = (dayIdx, exIdx, setIdx) => {
    setData(prev => {
      const n = cloneData(prev);
      const ex = n[selWeek-1].days[dayIdx].exercises[exIdx];
      ex.sets[setIdx].done = !ex.sets[setIdx].done;
      ex.done = ex.sets.every(s => s.done);
      return n;
    });
  };
  const toggleExDone = (dayIdx, exIdx) => {
    setData(prev => {
      const n = cloneData(prev);
      const ex = n[selWeek-1].days[dayIdx].exercises[exIdx];
      const allDone = !ex.done;
      ex.done = allDone;
      ex.sets.forEach(s => s.done = allDone);
      return n;
    });
  };
  const updateNotes = (dayIdx, val) => {
    setData(prev => { const n = cloneData(prev); n[selWeek-1].days[dayIdx].notes = val; return n; });
  };
  const markAllDone = (dayIdx) => {
    setData(prev => {
      const n = cloneData(prev);
      const d = n[selWeek-1].days[dayIdx];
      d.warmupDone = true;
      d.cooldownDone = true;
      if (d.exercises) d.exercises.forEach(ex => { ex.done = true; ex.sets.forEach(s => s.done = true); });
      d.done = true;
      return n;
    });
  };

  const getWeekProgress = wi => {
    const w = data[wi]; const wd = w.days.filter(d => d.type !== "rest");
    return wd.length > 0 ? Math.round(wd.filter(d => d.done).length / wd.length * 100) : 0;
  };
  const totalDone = data.reduce((a,w) => a + w.days.filter(d => d.done).length, 0);
  const totalWork = data.reduce((a,w) => a + w.days.filter(d => d.type !== "rest").length, 0);

  const exportCSV = () => {
    let csv = "Week,Week Name,Date,Day,Type,Workout,Exercise,Round,Done,Notes\n";
    data.forEach(w => w.days.forEach(d => {
      const dt = `${d.date.getFullYear()}-${String(d.date.getMonth()+1).padStart(2,'0')}-${String(d.date.getDate()).padStart(2,'0')}`;
      if (d.exercises) d.exercises.forEach(ex => ex.sets.forEach((s,si) => {
        csv += `${w.week},${w.weekName},${dt},${d.dayName},Workout,${d.workoutKey},${ex.name},${si+1},${s.done?"Y":"N"},"${d.notes}"\n`;
      }));
      else csv += `${w.week},${w.weekName},${dt},${d.dayName},${d.type},,,,${d.done?"Y":"N"},"${d.notes}"\n`;
    }));
    const b = new Blob([csv],{type:"text/csv"}); const u = URL.createObjectURL(b);
    const a = document.createElement("a"); a.href=u; a.download="workout_kettlebell_tracker.csv"; a.click(); URL.revokeObjectURL(u);
  };

  // --- DAY DETAIL VIEW ---
  if (selDay !== null) {
    const d = week.days[selDay];
    const wInfo = d.workoutKey ? WORKOUTS[d.workoutKey] : null;
    const allExDone = d.exercises ? d.exercises.every(e => e.done) : true;

    return (
      <div style={{fontFamily:"system-ui,sans-serif", maxWidth:700, margin:"0 auto", padding:16}}>
        <button onClick={() => { setSelDay(null); setExpandedEx(null); setShowWarmup(false); setShowCooldown(false); }} style={{padding:"6px 16px", background:"#4F46E5", color:"white", border:"none", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:13, marginBottom:12}}>
          \u2190 Back to Week {selWeek}
        </button>

        {/* Day Header */}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8, flexWrap:"wrap", gap:8}}>
          <h2 style={{margin:0, fontSize:20}}>{d.dayName}, {fmtDate(d.date)}</h2>
          <div style={{display:"flex", gap:6}}>
            {d.exercises && !allExDone && (
              <button onClick={() => markAllDone(selDay)} style={{padding:"8px 16px", border:"2px solid #16A34A", borderRadius:8, cursor:"pointer", fontWeight:700, background:"white", color:"#16A34A", fontSize:13}}>
                Mark All Done \u2713
              </button>
            )}
            <button onClick={() => toggleDayDone(selDay)} style={{
              padding:"8px 16px", border:"none", borderRadius:8, cursor:"pointer", fontWeight:700,
              background: d.done ? "#16A34A" : "#E5E7EB", color: d.done ? "white" : "#374151", fontSize:13
            }}>{d.done ? "Day Complete \u2713" : "Complete Day"}</button>
          </div>
        </div>

        {/* Week indicator */}
        {wInfo && (
          <div style={{padding:"6px 12px", borderRadius:6, marginBottom:12, background:"#FEF3C7", fontSize:12, color:"#92400E"}}>
            <strong>{wInfo.weekLabel}</strong> \u00B7 {wInfo.dayLabel} \u00B7 {wInfo.rounds} Rounds \u00B7 Rest {wInfo.restExercises} between exercises \u00B7 {wInfo.restRounds} between rounds
          </div>
        )}

        {/* --- WORKOUT DAY --- */}
        {d.type === "workout" && wInfo && (
          <div>
            {/* Workout header */}
            <div style={{padding:"10px 14px", borderRadius:8, marginBottom:14, background:wInfo.bg, border:`1px solid ${wInfo.border}`}}>
              <span style={{fontWeight:700, color:wInfo.color, fontSize:17}}>{wInfo.name}</span>
              <div style={{fontSize:12, color:"#6B7280", marginTop:2}}>
                {d.exercises.filter(e => e.done).length} / {d.exercises.length} exercises done \u00B7 {wInfo.rounds} rounds \u00B7 Rest {wInfo.restExercises} between exercises
              </div>
            </div>

            {/* Warm-Up Section */}
            <div style={{marginBottom:14, borderRadius:10, overflow:"hidden", border:"1px solid #FDE68A"}}>
              <div onClick={() => setShowWarmup(!showWarmup)} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"10px 14px", background: d.warmupDone ? "#DCFCE7" : "#FFFBEB", cursor:"pointer"
              }}>
                <div>
                  <span style={{fontWeight:700, color:"#D97706", fontSize:14}}>\uD83D\uDD25 Warm-Up (5\u20137 min)</span>
                  <span style={{fontSize:11, color:"#92400E", marginLeft:8}}>{showWarmup ? "\u25B2 Hide" : "\u25BC Show"}</span>
                </div>
                <button onClick={e => { e.stopPropagation(); toggleWarmupDone(selDay); }} style={{
                  padding:"4px 14px", border:"none", borderRadius:6, cursor:"pointer",
                  background: d.warmupDone ? "#16A34A" : "#E5E7EB", color: d.warmupDone ? "white" : "#374151", fontWeight:600, fontSize:12
                }}>{d.warmupDone ? "Done \u2713" : "Done"}</button>
              </div>
              {showWarmup && (
                <div style={{padding:"10px 14px", background:"#FFFBEB"}}>
                  <div style={{fontSize:12, color:"#92400E", marginBottom:10}}>Complete all phases before starting your workout. You should feel warm and slightly out of breath \u2014 but not tired.</div>
                  {WARMUP.map((phase, pi) => (
                    <div key={pi} style={{marginBottom: pi < WARMUP.length - 1 ? 10 : 0}}>
                      <div style={{fontSize:12, fontWeight:700, color:"#D97706", marginBottom:4}}>{phase.phase}</div>
                      <div style={{display:"grid", gap:3}}>
                        {phase.exercises.map((ex, ei) => (
                          <div key={ei} style={{display:"grid", gridTemplateColumns:"1fr auto", gap:8, padding:"5px 10px", background:"white", borderRadius:6, border:"1px solid #FDE68A", alignItems:"center"}}>
                            <div>
                              <span style={{fontSize:13, fontWeight:500}}>{ex.name}</span>
                              <span style={{fontSize:11, color:"#92400E", marginLeft:6}}>{ex.cue}</span>
                            </div>
                            <span style={{fontSize:12, color:"#D97706", fontWeight:600, whiteSpace:"nowrap"}}>{ex.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Main Workout Exercises */}
            <div style={{fontSize:13, fontWeight:700, color:"#374151", marginBottom:8}}>\uD83C\uDFCB\uFE0F\u200D\u2640\uFE0F Main Workout \u2014 {wInfo.rounds} Rounds</div>
            <div style={{display:"grid", gap:12}}>
              {d.exercises.map((ex, ei) => {
                const exInfo = wInfo.exercises[ei];
                const isOpen = expandedEx === ei;
                return (
                  <div key={ei} style={{border: ex.done ? "2px solid #86EFAC" : "1px solid #E5E7EB", borderRadius:12, overflow:"hidden", background: ex.done ? "#F0FDF4" : "white"}}>
                    {/* Exercise Header */}
                    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background: ex.done ? "#DCFCE7" : "#F9FAFB", borderBottom:"1px solid #E5E7EB", flexWrap:"wrap", gap:6}}>
                      <div style={{flex:1, minWidth:150}}>
                        <div style={{display:"flex", alignItems:"center", gap:8, flexWrap:"wrap"}}>
                          <span style={{fontWeight:700, fontSize:15}}>{ei+1}. {ex.name}</span>
                          <span style={{fontSize:11, color:"#9CA3AF"}}>{wInfo.rounds} \u00D7 {exInfo.reps}</span>
                        </div>
                        <div style={{fontSize:11, color:"#6B7280", marginTop:2}}>{exInfo.muscles}</div>
                      </div>
                      <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>
                        <a href={ytSearch(ex.name)} target="_blank" rel="noopener noreferrer" style={{
                          padding:"4px 10px", border:"1px solid #D1D5DB", borderRadius:6, cursor:"pointer",
                          background:"white", color:"#DC2626", fontWeight:600, fontSize:11, textDecoration:"none", display:"inline-flex", alignItems:"center"
                        }}>\u25B6 Video</a>
                        <button onClick={() => setExpandedEx(isOpen ? null : ei)} style={{
                          padding:"4px 10px", border:"1px solid #D1D5DB", borderRadius:6, cursor:"pointer",
                          background: isOpen ? "#4F46E5" : "white", color: isOpen ? "white" : "#4F46E5", fontWeight:600, fontSize:11
                        }}>{isOpen ? "Hide Guide \u25B2" : "How To \u25BC"}</button>
                        <button onClick={() => toggleExDone(selDay, ei)} style={{
                          padding:"4px 14px", border:"none", borderRadius:6, cursor:"pointer",
                          background: ex.done ? "#16A34A" : "#E5E7EB", color: ex.done ? "white" : "#374151", fontWeight:600, fontSize:12
                        }}>{ex.done ? "Done \u2713" : "Done"}</button>
                      </div>
                    </div>

                    {/* How To Guide */}
                    {isOpen && (
                      <div style={{padding:"12px 14px", background:"#FFFBEB", borderBottom:"1px solid #FDE68A"}}>
                        <div style={{marginBottom:8}}>
                          <div style={{fontSize:12, fontWeight:700, color:"#92400E", marginBottom:4}}>\uD83D\uDCD6 HOW TO DO IT:</div>
                          <div style={{fontSize:13, color:"#374151", lineHeight:1.5}}>{exInfo.howTo}</div>
                        </div>
                        <div style={{padding:"8px 10px", background:"#FEF3C7", borderRadius:6}}>
                          <div style={{fontSize:12, fontWeight:700, color:"#92400E", marginBottom:2}}>\uD83D\uDCA1 TIPS:</div>
                          <div style={{fontSize:12, color:"#78350F", lineHeight:1.4}}>{exInfo.tips}</div>
                        </div>
                      </div>
                    )}

                    {/* Round Tracking */}
                    <div style={{padding:"10px 14px"}}>
                      <div style={{display:"flex", gap:8, alignItems:"center", flexWrap:"wrap"}}>
                        {ex.sets.map((s, si) => (
                          <button key={si} onClick={() => toggleSetDone(selDay, ei, si)} style={{
                            display:"flex", alignItems:"center", gap:4, padding:"6px 14px",
                            border: s.done ? "1px solid #86EFAC" : "1px solid #D1D5DB",
                            borderRadius:6, cursor:"pointer", fontSize:12, fontWeight:600,
                            background: s.done ? "#DCFCE7" : "white", color: s.done ? "#16A34A" : "#6B7280"
                          }}>
                            Round {si+1} {s.done ? "\u2713" : ""}
                          </button>
                        ))}
                        <span style={{fontSize:11, color:"#9CA3AF"}}>{exInfo.reps}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cool-Down Section */}
            <div style={{marginTop:14, borderRadius:10, overflow:"hidden", border:"1px solid #BFDBFE"}}>
              <div onClick={() => setShowCooldown(!showCooldown)} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"10px 14px", background: d.cooldownDone ? "#DCFCE7" : "#EFF6FF", cursor:"pointer"
              }}>
                <div>
                  <span style={{fontWeight:700, color:"#2563EB", fontSize:14}}>\uD83E\uDDD8 Cool-Down (5 min)</span>
                  <span style={{fontSize:11, color:"#1E40AF", marginLeft:8}}>{showCooldown ? "\u25B2 Hide" : "\u25BC Show"}</span>
                </div>
                <button onClick={e => { e.stopPropagation(); toggleCooldownDone(selDay); }} style={{
                  padding:"4px 14px", border:"none", borderRadius:6, cursor:"pointer",
                  background: d.cooldownDone ? "#16A34A" : "#E5E7EB", color: d.cooldownDone ? "white" : "#374151", fontWeight:600, fontSize:12
                }}>{d.cooldownDone ? "Done \u2713" : "Done"}</button>
              </div>
              {showCooldown && (
                <div style={{padding:"10px 14px", background:"#EFF6FF"}}>
                  <div style={{fontSize:13, color:"#1E40AF", lineHeight:1.5}}>{COOLDOWN_TEXT}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- REST DAY --- */}
        {d.type === "rest" && (
          <div style={{padding:24, borderRadius:12, background:"#F3F4F6", border:"1px solid #E5E7EB", textAlign:"center"}}>
            <div style={{fontSize:36, marginBottom:8}}>\uD83D\uDE34</div>
            <div style={{fontWeight:700, fontSize:16, color:"#374151", marginBottom:4}}>Rest Day</div>
            <div style={{fontSize:13, color:"#6B7280"}}>Recover, stretch gently, stay hydrated, and get good sleep. Your muscles grow and repair on rest days!</div>
          </div>
        )}

        {/* Notes */}
        <div style={{marginTop:14}}>
          <div style={{fontSize:13, fontWeight:600, marginBottom:4}}>Notes</div>
          <textarea value={d.notes} onChange={e => updateNotes(selDay, e.target.value)} placeholder="How did it feel? Energy level? Weight used? Any soreness?"
            style={{width:"100%", padding:10, border:"1px solid #D1D5DB", borderRadius:8, fontSize:13, minHeight:60, resize:"vertical", boxSizing:"border-box"}} />
        </div>
      </div>
    );
  }

  // --- CALENDAR VIEW ---
  return (
    <div style={{fontFamily:"system-ui,sans-serif", maxWidth:700, margin:"0 auto", padding:16}}>
      <div style={{marginBottom:6}}>
        <h1 style={{fontSize:20, fontWeight:700, margin:0}}>At-Home Strength Training</h1>
        <div style={{fontSize:13, color:"#6B7280", marginTop:2}}>4-Week Kettlebell & Bodyweight Program</div>
        <div style={{fontSize:12, color:"#9CA3AF"}}>1 kettlebell (10\u201320 lbs) + exercise mat \u00B7 30\u201340 min \u00B7 3 days/week</div>
        <div style={{fontSize:12, color:"#9CA3AF"}}>Mar 23 \u2013 Apr 19, 2026 \u00B7 4 weeks progressive</div>
      </div>

      {/* Progress */}
      <div style={{background:"#F3F4F6", borderRadius:10, padding:12, marginBottom:10}}>
        <div style={{display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4}}>
          <span style={{fontWeight:600}}>Overall Progress</span>
          <span style={{fontWeight:700, color:"#4F46E5"}}>{totalWork>0?Math.round(totalDone/totalWork*100):0}% ({totalDone}/{totalWork})</span>
        </div>
        <div style={{background:"#D1D5DB", borderRadius:999, height:8}}>
          <div style={{background:"#4F46E5", borderRadius:999, height:8, width:`${totalWork>0?Math.round(totalDone/totalWork*100):0}%`, transition:"width 0.3s"}} />
        </div>
      </div>

      {/* Week info */}
      <div style={{padding:"8px 12px", borderRadius:8, marginBottom:10, background:"#FEF3C7", fontSize:12, color:"#92400E"}}>
        <strong>Week {selWeek} \u2014 {WEEK_NAMES[selWeek-1]}</strong>
        <span style={{opacity:0.8}}> \u00B7 {selWeek <= 2 ? "3 rounds" : "4 rounds"} \u00B7 Reps & intensity increase each week</span>
      </div>

      {/* Schedule overview */}
      <div style={{padding:"8px 12px", borderRadius:8, marginBottom:10, background:"#F9FAFB", border:"1px solid #E5E7EB", fontSize:12}}>
        <div style={{display:"grid", gridTemplateColumns:"auto 1fr", gap:"2px 12px"}}>
          <span style={{color:"#C2410C", fontWeight:600}}>Monday:</span><span style={{color:"#374151"}}>\uD83C\uDFCB\uFE0F Full Body</span>
          <span style={{color:"#7C3AED", fontWeight:600}}>Wednesday:</span><span style={{color:"#374151"}}>\uD83E\uDDB5 Lower Body Focus</span>
          <span style={{color:"#2563EB", fontWeight:600}}>Friday:</span><span style={{color:"#374151"}}>\uD83D\uDCAA Upper Body Focus</span>
          <span style={{color:"#9CA3AF", fontWeight:600}}>Other days:</span><span style={{color:"#374151"}}>\uD83D\uDE34 Rest & Recovery</span>
        </div>
      </div>

      {/* Week selector */}
      <div style={{display:"flex", flexWrap:"wrap", gap:4, marginBottom:10}}>
        {data.map((w, i) => {
          const pct = getWeekProgress(i); const sel = selWeek===i+1;
          return (
            <button key={i} onClick={() => setSelWeek(i+1)} style={{
              flex:1, minWidth:70, height:50, border: sel?"2px solid #4F46E5":"1px solid #D1D5DB",
              borderRadius:6, cursor:"pointer", fontWeight: sel?700:500,
              background: pct===100?"#DCFCE7":sel?"#EEF2FF":"white", fontSize:11,
              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2,
              color: pct===100?"#16A34A":"#374151"
            }}>
              <span style={{fontWeight:700}}>Week {i+1}</span>
              <span style={{fontSize:10, color: pct===100?"#16A34A":"#6B7280"}}>{WEEK_NAMES[i]}</span>
              {pct > 0 && <div style={{width:30, height:2, background:"#E5E7EB", borderRadius:2}}>
                <div style={{width:`${pct}%`, height:2, background:pct===100?"#16A34A":"#4F46E5", borderRadius:2}} />
              </div>}
            </button>
          );
        })}
      </div>

      {/* Day cards */}
      <div style={{display:"grid", gap:6}}>
        {week.days.map((d, di) => {
          const wI = d.workoutKey ? WORKOUTS[d.workoutKey] : null;
          const isRest = d.type === "rest";
          return (
            <div key={di} onClick={() => { if(!isRest){ setSelDay(di); setExpandedEx(null); setShowWarmup(false); setShowCooldown(false); }}}
              style={{
                display:"flex", alignItems:"center", gap:12, padding:"12px 14px",
                borderRadius:10, cursor: isRest?"default":"pointer",
                border: d.done?"1px solid #86EFAC":"1px solid #E5E7EB",
                background: d.done?"#F0FDF4":isRest?"#FAFAFA":"white",
                opacity: isRest?0.6:1
              }}>
              <div style={{textAlign:"center", minWidth:48}}>
                <div style={{fontSize:11, color:"#9CA3AF", fontWeight:600}}>{d.dayName}</div>
                <div style={{fontSize:14, fontWeight:700, color:"#374151"}}>{fmtDate(d.date)}</div>
              </div>
              <div style={{flex:1}}>
                {d.type==="workout" && wI && (
                  <div style={{display:"flex", alignItems:"center", gap:6, flexWrap:"wrap"}}>
                    <span style={{padding:"3px 10px", borderRadius:6, fontSize:12, fontWeight:700, background:wI.bg, color:wI.color, border:`1px solid ${wI.border}`}}>
                      {wI.name}
                    </span>
                    <span style={{fontSize:11, color:"#6B7280"}}>{d.exercises.filter(e=>e.done).length}/{d.exercises.length}</span>
                    <span style={{fontSize:11, color:"#9CA3AF"}}>tap to open \u2192</span>
                  </div>
                )}
                {isRest && <span style={{fontSize:13, color:"#9CA3AF"}}>\uD83D\uDE34 Rest Day</span>}
              </div>
              {!isRest && (
                <button onClick={e => { e.stopPropagation(); toggleDayDone(di); }} style={{
                  padding:"6px 14px", border:"none", borderRadius:6, cursor:"pointer",
                  background: d.done?"#16A34A":"#F3F4F6", color: d.done?"white":"#6B7280", fontWeight:600, fontSize:12
                }}>{d.done ? "\u2713" : "Done"}</button>
              )}
            </div>
          );
        })}
      </div>

      {/* Helpful Tips */}
      <div style={{marginTop:16, borderRadius:12, overflow:"hidden", border:"1px solid #E5E7EB"}}>
        <div style={{padding:"10px 14px", background:"#F9FAFB", borderBottom:"1px solid #E5E7EB"}}>
          <span style={{fontWeight:700, fontSize:14, color:"#374151"}}>Helpful Tips & Reminders</span>
        </div>
        <div style={{display:"grid", gap:0}}>
          {TIPS.map((t, ti) => (
            <div key={ti} style={{padding:"10px 14px", borderBottom: ti < TIPS.length-1 ? "1px solid #F3F4F6" : "none"}}>
              <div style={{fontWeight:700, fontSize:13, color:"#374151", marginBottom:2}}>{t.icon} {t.title}</div>
              <div style={{fontSize:12, color:"#6B7280", lineHeight:1.5}}>{t.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Motivational footer */}
      <div style={{marginTop:12, padding:12, background:"#FFF7ED", borderRadius:10, textAlign:"center", fontSize:13, color:"#C2410C", fontWeight:600, fontStyle:"italic"}}>
        You've got this \u2014 one rep at a time!
      </div>

      <button onClick={exportCSV} style={{marginTop:14, width:"100%", padding:12, background:"#059669", color:"white", border:"none", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:14}}>
        \uD83D\uDCE5 Export All Data as CSV
      </button>
    </div>
  );
}
