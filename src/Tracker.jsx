import { useState, useEffect } from "react";

const WARMUP_CORE = [
  { name: "Marching in Place", duration: "30–45 seconds" },
  { name: "Arm Circles (forward & backward)", duration: "15 sec each direction" },
  { name: "Gentle Torso Twists", duration: "30 seconds" },
  { name: "Cat-Cow Stretches (slow)", duration: "30 sec (5–6 reps)" },
  { name: "Deep Belly Breathing", duration: "30 sec (4 breaths)" },
];

const WARMUP_LEGS = [
  { name: "Marching in Place", duration: "30–45 seconds" },
  { name: "Leg Swings (front to back)", duration: "10 per leg" },
  { name: "Hip Circles", duration: "10 circles each direction" },
  { name: "Bodyweight Half Squats (slow)", duration: "8–10 reps" },
  { name: "Ankle Rolls", duration: "10 circles each foot" },
];

const WORKOUTS = {
  weekA_core: {
    name: "Core Strength (Option A)",
    weekLabel: "Week A",
    color: "#E11D48", bg: "#FFF1F2", border: "#FECDD3",
    warmup: WARMUP_CORE,
    exercises: [
      { name: "Dead Bugs", sets: 2, reps: "10 per side", videoId: "4XLEnwUr1d8",
        howTo: "Lie on your back with arms reaching toward the ceiling and knees bent at 90° (shins parallel to floor). Slowly extend your RIGHT arm behind your head while extending your LEFT leg straight out, hovering just above the floor. Return to start and repeat with the opposite arm and leg. That's one rep per side.",
        tips: "Press your lower back into the floor the entire time — if your back arches, you've gone too far. Go slow and controlled. Breathe out as you extend." },
      { name: "Glute Bridges", sets: 2, reps: "15 reps", videoId: "OUgsJ8-Vi0E",
        howTo: "Lie on your back with knees bent, feet flat on the floor hip-width apart. Squeeze your glutes and push through your heels to lift your hips toward the ceiling until your body forms a straight line from shoulders to knees. Hold for 1 second at the top, then lower slowly.",
        tips: "Don't push from your lower back — squeeze your glutes to drive the movement. Keep your core tight. Feet should be close enough that you can almost touch your heels with your fingertips." },
      { name: "Bird Dogs", sets: 2, reps: "10 per side", videoId: "wiFNA-KL1_Y",
        howTo: "Start on all fours (hands under shoulders, knees under hips). Simultaneously extend your RIGHT arm forward and LEFT leg backward until both are parallel to the floor. Hold for 1–2 seconds, then return to start. Repeat with the opposite arm and leg.",
        tips: "Keep your hips level — don't let them rotate. Move slowly and with control. Imagine balancing a cup of water on your lower back." },
      { name: "Standing Side Bends", sets: 2, reps: "12 per side", videoId: "dL1sFBQ7Nyg",
        howTo: "Stand tall with feet hip-width apart. Place one hand behind your head and let the other arm hang at your side. Slowly bend sideways toward the hanging arm, feeling a stretch on the opposite side. Return to standing. Complete all reps on one side, then switch.",
        tips: "Move only side to side — don't lean forward or backward. Keep your core engaged throughout. Go slow and feel the stretch." },
      { name: "Knee-to-Chest Hold", sets: 2, reps: "20 sec each leg", videoId: "gSGMsC3VJDY",
        howTo: "Lie on your back. Bring one knee toward your chest and hold it with both hands. Keep the other leg extended flat on the floor (or slightly bent if more comfortable). Hold for 20 seconds, breathing deeply. Switch legs.",
        tips: "This is great for digestion and lower back relief. Breathe deeply into your belly while holding. Don't strain your neck — keep your head on the floor." },
    ],
  },
  weekA_legs: {
    name: "Butt & Legs (Option A)",
    weekLabel: "Week A",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    warmup: WARMUP_LEGS,
    exercises: [
      { name: "Bodyweight Squats", sets: 2, reps: "15 reps", videoId: "aclHkVaku9U",
        howTo: "Stand with feet shoulder-width apart, toes slightly turned out. Push your hips back and bend your knees to lower yourself as if sitting in a chair. Go as low as comfortable (aim for thighs parallel to floor). Push through your heels to stand back up.",
        tips: "Keep your chest up and weight in your heels. Don't let your knees cave inward. If balance is tricky, hold your arms out in front of you." },
      { name: "Donkey Kicks", sets: 2, reps: "12 per leg", videoId: "JFhR4jVAaEM",
        howTo: "Start on all fours (hands under shoulders, knees under hips). Keeping your knee bent at 90°, lift one leg up behind you, pushing your foot toward the ceiling until your thigh is parallel to the floor. Lower back down with control. Complete all reps on one leg, then switch.",
        tips: "Squeeze your glute at the top of each rep. Don't arch your lower back — keep your core tight. The movement should come from your hip, not your back." },
      { name: "Standing Calf Raises", sets: 2, reps: "15 reps", videoId: "Zep-wKHWkNM",
        howTo: "Stand with feet hip-width apart. Rise up onto your toes as high as you can, squeezing your calves at the top. Hold for 1 second. Lower slowly back down (2–3 seconds). For balance, lightly hold a wall or chair.",
        tips: "Go slow — calves respond to time under tension. Don't bounce. For a deeper stretch, stand on the edge of a step with heels hanging off." },
      { name: "Fire Hydrants", sets: 2, reps: "12 per leg", videoId: "La3xEMsRJcE",
        howTo: "Start on all fours. Keeping your knee bent at 90°, lift one leg out to the side (like a dog at a fire hydrant). Lift until your thigh is roughly parallel to the floor. Lower with control. Complete all reps on one side, then switch.",
        tips: "Keep your hips level — don't lean to the opposite side. Squeeze your glute at the top. Core stays tight throughout." },
      { name: "Wall Sit", sets: 2, reps: "20–30 sec hold", videoId: "y-wV4Lz6rLk",
        howTo: "Stand with your back against a wall. Slide down until your knees are at a 90° angle (thighs parallel to floor). Keep your back flat against the wall, feet shoulder-width apart. Hold the position. Come back up when time is done.",
        tips: "Keep your weight in your heels, not your toes. Breathe normally — don't hold your breath. If 30 seconds is too hard, start with 15 and build up." },
    ],
  },
  weekB_core: {
    name: "Core Strength (Option B)",
    weekLabel: "Week B",
    color: "#E11D48", bg: "#FFF1F2", border: "#FECDD3",
    warmup: WARMUP_CORE,
    exercises: [
      { name: "Modified Plank (on knees)", sets: 2, reps: "20–30 sec hold", videoId: "iDSHokfXqyA",
        howTo: "Place your forearms on the ground, elbows under shoulders. Rest on your knees (not toes). Your body should form a straight line from head to knees. Hold the position, keeping your core tight.",
        tips: "Don't let your hips sag or pike up. Breathe normally. Squeeze your glutes. When this feels easy, try lifting to your toes for a full plank." },
      { name: "Lying Leg Slides", sets: 2, reps: "10 per leg", videoId: "4bInaM1Jxw4",
        howTo: "Lie on your back with knees bent, feet flat on the floor. Slowly slide one heel along the floor to extend your leg fully, then slide it back to the starting position. Keep your lower back pressed into the floor throughout. Alternate legs.",
        tips: "This is a gentle core exercise perfect for beginners. If your back starts to arch, don't extend the leg as far. Focus on keeping your belly button pulled toward your spine." },
      { name: "Cat-Cow Stretches", sets: 2, reps: "10 reps", videoId: "kqnua4rHVVA",
        howTo: "Start on all fours. COW: Inhale, drop your belly toward the floor, lift your chest and tailbone up. CAT: Exhale, round your spine toward the ceiling, tuck your chin and tailbone. Flow between the two positions slowly.",
        tips: "Great for spinal mobility and digestion. Move with your breath — inhale for cow, exhale for cat. Go slow and really feel each position." },
      { name: "Seated Spinal Twists", sets: 2, reps: "15 sec each side", videoId: "p04Z1Rp6Jjk",
        howTo: "Sit on the floor with legs extended. Bend your right knee and place your right foot outside your left thigh. Place your left elbow on the outside of your right knee. Gently twist to the right, looking over your right shoulder. Hold for 15 seconds. Switch sides.",
        tips: "Sit up tall — don't slouch. The twist should come from your mid-back, not just your neck. Breathe deeply into the stretch." },
      { name: "Supine Windshield Wipers", sets: 2, reps: "8 per side", videoId: "5mYdjAYPqO8",
        howTo: "Lie on your back with arms out to the sides in a T position. Lift your legs with knees bent at 90°. Slowly lower both knees to the RIGHT side (keeping shoulders on the floor), then bring them back to center and lower to the LEFT side. That's one rep per side.",
        tips: "Keep your shoulders glued to the floor. Go slowly and with control. If it's too hard with legs at 90°, keep your feet on the floor and drop bent knees side to side." },
    ],
  },
  weekB_legs: {
    name: "Butt & Legs (Option B)",
    weekLabel: "Week B",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    warmup: WARMUP_LEGS,
    exercises: [
      { name: "Sumo Squats", sets: 2, reps: "15 reps", videoId: "sqDGkIEbsBs",
        howTo: "Stand with feet wider than shoulder-width, toes pointed out at 45°. Clasp your hands in front of your chest. Push your hips back and bend your knees to lower into a squat. Push through your heels to stand back up.",
        tips: "Keep your knees tracking over your toes — don't let them cave in. This targets inner thighs more than regular squats. Stay upright through your torso." },
      { name: "Glute Bridge Pulses", sets: 2, reps: "20 reps", videoId: "Zs5RTXV7rGk",
        howTo: "Set up like a regular glute bridge (on back, knees bent, feet flat). Lift your hips to the top position. Instead of lowering all the way down, lower just a few inches and pulse back up. Keep pulsing for all 20 reps without fully resting at the bottom.",
        tips: "Keep constant tension on your glutes — don't touch down between pulses. Squeeze hard at the top of each pulse. This will burn!" },
      { name: "Side-Lying Leg Lifts", sets: 2, reps: "12 per leg", videoId: "jGHqFtR_0mQ",
        howTo: "Lie on your side with legs stacked, supporting your head with your bottom arm. Keeping your top leg straight, lift it up toward the ceiling (about 45°). Lower slowly with control. Complete all reps, then switch sides.",
        tips: "Don't roll your hips backward — stay stacked. Point your toe slightly forward (not up) to target the outer glute. Keep the movement controlled, no swinging." },
      { name: "Reverse Lunges", sets: 2, reps: "10 per leg", videoId: "xrPteyQLGAo",
        howTo: "Stand tall with feet hip-width apart. Step one foot BACK, lowering your back knee toward the ground until both knees are roughly at 90°. Push through your front foot to return to standing. Alternate legs or do all reps on one side, then switch.",
        tips: "Step back, not forward — reverse lunges are easier on your knees. Keep your torso upright. Hold a wall or chair for balance if needed." },
      { name: "Clamshells", sets: 2, reps: "15 per side", videoId: "bC5bDHjSIwg",
        howTo: "Lie on your side with knees bent at 45° and feet together. Keeping your feet touching, lift your top knee as high as you can (like a clamshell opening) without moving your pelvis. Lower slowly. Complete all reps, then switch sides.",
        tips: "Keep your hips stacked — don't roll backward. Squeeze your glute at the top. If it's too easy, wrap a resistance band above your knees." },
    ],
  },
};

const TIPS = [
  { icon: "🔥", title: "Why Warm Up?", text: "Warming up increases blood flow to your muscles, reduces injury risk, and helps you get the most out of every exercise. Never skip it! Even 3 minutes makes a big difference." },
  { icon: "❤️", title: "For Bloating Relief", text: "Stay hydrated throughout the day, eat slowly, and include deep belly breathing (inhale 4 counts, exhale 6 counts) before or after workouts. Cat-cow stretches and knee-to-chest holds are especially great for digestion." },
  { icon: "💪", title: "Progression", text: "After 2–3 weeks, gradually increase to 3 rounds or hold planks/wall sits a bit longer. Listen to your body and take it at your own pace!" },
  { icon: "⭐", title: "General Reminders", text: "Each session is only 15–20 minutes (including warm-up). Always warm up before you start. Rest 30–60 seconds between rounds. Click the YouTube links to watch form tutorials before trying each exercise!" },
];

const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const buildCalendar = () => {
  const weeks = [];
  let d = new Date(2026, 1, 23); // Feb 23, 2026 (Monday)
  let wk = 1;
  while (wk <= 8) {
    const isWeekA = wk % 2 === 1;
    const days = [];
    for (let i = 0; i < 7; i++) {
      const dow = d.getDay();
      let type = "rest";
      let workoutKey = null;
      if (dow === 1 || dow === 3 || dow === 5) { type = "walking"; }
      else if (dow === 2) { type = "workout"; workoutKey = isWeekA ? "weekA_core" : "weekB_core"; }
      else if (dow === 4) { type = "workout"; workoutKey = isWeekA ? "weekA_legs" : "weekB_legs"; }
      days.push({
        date: new Date(d), dayName: DAYS[dow], type, workoutKey,
        done: false, notes: "",
        warmupDone: false,
        exercises: workoutKey ? WORKOUTS[workoutKey].exercises.map(ex => ({
          name: ex.name,
          sets: Array.from({length: ex.sets}, () => ({ done: false })),
          done: false,
        })) : null,
      });
      d.setDate(d.getDate() + 1);
    }
    weeks.push({ week: wk, isWeekA, days });
    wk++;
  }
  return weeks;
};

const STORAGE_KEY = "harold_workout_core_data";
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

export default function Tracker() {
  const [data, setData] = useState(() => loadData() || buildCalendar());
  const [selWeek, setSelWeek] = useState(1);
  const [selDay, setSelDay] = useState(null);
  const [expandedEx, setExpandedEx] = useState(null);
  const [showWarmup, setShowWarmup] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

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
    let csv = "Week,Week Type,Date,Day,Type,Workout,Exercise,Round,Done,Notes\n";
    data.forEach(w => w.days.forEach(d => {
      const dt = `${d.date.getFullYear()}-${String(d.date.getMonth()+1).padStart(2,'0')}-${String(d.date.getDate()).padStart(2,'0')}`;
      const wType = w.isWeekA ? "A" : "B";
      if (d.exercises) d.exercises.forEach(ex => ex.sets.forEach((s,si) => {
        csv += `${w.week},${wType},${dt},${d.dayName},Workout,${d.workoutKey},${ex.name},${si+1},${s.done?"Y":"N"},"${d.notes}"\n`;
      }));
      else csv += `${w.week},${wType},${dt},${d.dayName},${d.type},,,,${d.done?"Y":"N"},"${d.notes}"\n`;
    }));
    const b = new Blob([csv],{type:"text/csv"}); const u = URL.createObjectURL(b);
    const a = document.createElement("a"); a.href=u; a.download="workout_core_legs_tracker.csv"; a.click(); URL.revokeObjectURL(u);
  };

  // --- DAY DETAIL VIEW ---
  if (selDay !== null) {
    const d = week.days[selDay];
    const wInfo = d.workoutKey ? WORKOUTS[d.workoutKey] : null;
    const allExDone = d.exercises ? d.exercises.every(e => e.done) : true;
    const hasVideo = d.type === "workout" && wInfo && activeVideo;

    return (
      <div style={{fontFamily:"system-ui,sans-serif", maxWidth: hasVideo ? "100%" : 700, margin:"0 auto", padding:16}}>
        <button onClick={() => { setSelDay(null); setExpandedEx(null); setShowWarmup(false); setActiveVideo(null); }} style={{padding:"6px 16px", background:"#4F46E5", color:"white", border:"none", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:13, marginBottom:12}}>
          ← Back to Week {selWeek}
        </button>

        {/* Day Header */}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8, flexWrap:"wrap", gap:8}}>
          <h2 style={{margin:0, fontSize:20}}>{d.dayName}, {fmtDate(d.date)} — Week {selWeek} ({week.isWeekA ? "A" : "B"})</h2>
          <div style={{display:"flex", gap:6}}>
            {d.exercises && !allExDone && (
              <button onClick={() => markAllDone(selDay)} style={{padding:"8px 16px", border:"2px solid #16A34A", borderRadius:8, cursor:"pointer", fontWeight:700, background:"white", color:"#16A34A", fontSize:13}}>
                Mark All Done ✓
              </button>
            )}
            <button onClick={() => toggleDayDone(selDay)} style={{
              padding:"8px 16px", border:"none", borderRadius:8, cursor:"pointer", fontWeight:700,
              background: d.done ? "#16A34A" : "#E5E7EB", color: d.done ? "white" : "#374151", fontSize:13
            }}>{d.done ? "Day Complete ✓" : "Complete Day"}</button>
          </div>
        </div>

        {/* Week type indicator */}
        <div style={{padding:"6px 12px", borderRadius:6, marginBottom:12, background: week.isWeekA ? "#DBEAFE" : "#E0E7FF", fontSize:12, color: week.isWeekA ? "#1E40AF" : "#3730A3"}}>
          <strong>{week.isWeekA ? "Week A" : "Week B"}</strong> — {week.isWeekA ? "Option A exercises this week" : "Option B exercises this week (different from Week A!)"}
        </div>

        {/* --- WORKOUT DAY --- */}
        {d.type === "workout" && wInfo && (
          <div style={{display:"flex", gap:16, alignItems:"flex-start"}}>
            <div style={{flex:1, minWidth:0}}>
              {/* Workout header */}
              <div style={{padding:"10px 14px", borderRadius:8, marginBottom:14, background:wInfo.bg, border:`1px solid ${wInfo.border}`}}>
                <span style={{fontWeight:700, color:wInfo.color, fontSize:17}}>{wInfo.name}</span>
                <div style={{fontSize:12, color:"#6B7280", marginTop:2}}>
                  {d.exercises.filter(e => e.done).length} / {d.exercises.length} exercises done · 2 rounds · Rest 30–60 sec between rounds
                </div>
              </div>

              {/* Warm-Up Section */}
              <div style={{marginBottom:14, borderRadius:10, overflow:"hidden", border:"1px solid #FDE68A"}}>
                <div onClick={() => setShowWarmup(!showWarmup)} style={{
                  display:"flex", justifyContent:"space-between", alignItems:"center",
                  padding:"10px 14px", background: d.warmupDone ? "#DCFCE7" : "#FFFBEB", cursor:"pointer"
                }}>
                  <div>
                    <span style={{fontWeight:700, color:"#D97706", fontSize:14}}>🔥 Warm-Up (3–5 min)</span>
                    <span style={{fontSize:11, color:"#92400E", marginLeft:8}}>{showWarmup ? "▲ Hide" : "▼ Show"}</span>
                  </div>
                  <button onClick={e => { e.stopPropagation(); toggleWarmupDone(selDay); }} style={{
                    padding:"4px 14px", border:"none", borderRadius:6, cursor:"pointer",
                    background: d.warmupDone ? "#16A34A" : "#E5E7EB", color: d.warmupDone ? "white" : "#374151", fontWeight:600, fontSize:12
                  }}>{d.warmupDone ? "Done ✓" : "Done"}</button>
                </div>
                {showWarmup && (
                  <div style={{padding:"10px 14px", background:"#FFFBEB"}}>
                    <div style={{fontSize:12, color:"#92400E", marginBottom:8}}>Complete all moves once through before starting your workout.</div>
                    <div style={{display:"grid", gap:4}}>
                      {wInfo.warmup.map((w, wi) => (
                        <div key={wi} style={{display:"flex", justifyContent:"space-between", padding:"6px 10px", background:"white", borderRadius:6, border:"1px solid #FDE68A"}}>
                          <span style={{fontSize:13, fontWeight:500}}>{wi+1}. {w.name}</span>
                          <span style={{fontSize:12, color:"#92400E", fontWeight:600}}>{w.duration}</span>
                        </div>
                      ))}
                    </div>
                    <a href="https://www.youtube.com/results?search_query=5+minute+warm+up+before+workout+at+home" target="_blank" rel="noopener noreferrer"
                      style={{display:"inline-block", marginTop:8, padding:"6px 12px", background:"#DC2626", color:"white", borderRadius:6, fontSize:12, fontWeight:600, textDecoration:"none"}}>
                      🎥 Watch a warm-up routine on YouTube
                    </a>
                  </div>
                )}
              </div>

              {/* Main Workout Exercises */}
              <div style={{fontSize:13, fontWeight:700, color:"#374151", marginBottom:8}}>🏋️‍♀️ Main Workout — 2 Rounds</div>
              <div style={{display:"grid", gap:12}}>
                {d.exercises.map((ex, ei) => {
                  const exInfo = wInfo.exercises[ei];
                  const isOpen = expandedEx === ei;
                  const isPlaying = activeVideo === exInfo.videoId;
                  return (
                    <div key={ei} style={{border: ex.done ? "2px solid #86EFAC" : isPlaying ? "2px solid #4F46E5" : "1px solid #E5E7EB", borderRadius:12, overflow:"hidden", background: ex.done ? "#F0FDF4" : "white"}}>
                      {/* Exercise Header */}
                      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", background: ex.done ? "#DCFCE7" : "#F9FAFB", borderBottom:"1px solid #E5E7EB", flexWrap:"wrap", gap:6}}>
                        <div style={{flex:1, minWidth:150}}>
                          <div style={{display:"flex", alignItems:"center", gap:8, flexWrap:"wrap"}}>
                            <span style={{fontWeight:700, fontSize:15}}>{ei+1}. {ex.name}</span>
                            <span style={{fontSize:11, color:"#9CA3AF"}}>Target: {exInfo.sets} × {exInfo.reps}</span>
                          </div>
                        </div>
                        <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>
                          {exInfo.videoId && (
                            <button onClick={() => setActiveVideo(isPlaying ? null : exInfo.videoId)} style={{
                              padding:"4px 10px", border:"1px solid #D1D5DB", borderRadius:6, cursor:"pointer",
                              background: isPlaying ? "#DC2626" : "white", color: isPlaying ? "white" : "#DC2626", fontWeight:600, fontSize:11
                            }}>{isPlaying ? "⏹ Stop" : "▶ Video"}</button>
                          )}
                          <button onClick={() => setExpandedEx(isOpen ? null : ei)} style={{
                            padding:"4px 10px", border:"1px solid #D1D5DB", borderRadius:6, cursor:"pointer",
                            background: isOpen ? "#4F46E5" : "white", color: isOpen ? "white" : "#4F46E5", fontWeight:600, fontSize:11
                          }}>{isOpen ? "Hide Guide ▲" : "How To ▼"}</button>
                          <button onClick={() => toggleExDone(selDay, ei)} style={{
                            padding:"4px 14px", border:"none", borderRadius:6, cursor:"pointer",
                            background: ex.done ? "#16A34A" : "#E5E7EB", color: ex.done ? "white" : "#374151", fontWeight:600, fontSize:12
                          }}>{ex.done ? "Done ✓" : "Done"}</button>
                        </div>
                      </div>

                      {/* How To Guide */}
                      {isOpen && (
                        <div style={{padding:"12px 14px", background:"#FFFBEB", borderBottom:"1px solid #FDE68A"}}>
                          <div style={{marginBottom:8}}>
                            <div style={{fontSize:12, fontWeight:700, color:"#92400E", marginBottom:4}}>📖 HOW TO DO IT:</div>
                            <div style={{fontSize:13, color:"#374151", lineHeight:1.5}}>{exInfo.howTo}</div>
                          </div>
                          <div style={{padding:"8px 10px", background:"#FEF3C7", borderRadius:6}}>
                            <div style={{fontSize:12, fontWeight:700, color:"#92400E", marginBottom:2}}>💡 TIPS:</div>
                            <div style={{fontSize:12, color:"#78350F", lineHeight:1.4}}>{exInfo.tips}</div>
                          </div>
                        </div>
                      )}

                      {/* Round Tracking */}
                      <div style={{padding:"10px 14px"}}>
                        <div style={{display:"flex", gap:8, alignItems:"center"}}>
                          {ex.sets.map((s, si) => (
                            <button key={si} onClick={() => toggleSetDone(selDay, ei, si)} style={{
                              display:"flex", alignItems:"center", gap:4, padding:"6px 14px",
                              border: s.done ? "1px solid #86EFAC" : "1px solid #D1D5DB",
                              borderRadius:6, cursor:"pointer", fontSize:12, fontWeight:600,
                              background: s.done ? "#DCFCE7" : "white", color: s.done ? "#16A34A" : "#6B7280"
                            }}>
                              Round {si+1} {s.done ? "✓" : ""}
                            </button>
                          ))}
                          <span style={{fontSize:11, color:"#9CA3AF"}}>{exInfo.reps}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right column: sticky video player */}
            {activeVideo && (
              <div style={{flex:1, minWidth:0, position:"sticky", top:16, alignSelf:"flex-start"}}>
                <div style={{borderRadius:12, overflow:"hidden", border:"1px solid #E5E7EB", background:"#000"}}>
                  <iframe
                    key={activeVideo}
                    width="100%"
                    style={{display:"block", aspectRatio:"16/9"}}
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1&loop=1&playlist=${activeVideo}&mute=1&rel=0&modestbranding=1`}
                    title="Exercise demo"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                  <div style={{padding:"10px 12px", background:"#1F2937"}}>
                    <div style={{fontSize:12, color:"#9CA3AF", marginBottom:4}}>Now playing</div>
                    <div style={{fontSize:14, fontWeight:700, color:"white"}}>
                      {wInfo.exercises.find(e => e.videoId === activeVideo)?.name}
                    </div>
                    <button onClick={() => setActiveVideo(null)} style={{
                      marginTop:8, width:"100%", padding:"6px 0", background:"#374151", color:"#D1D5DB",
                      border:"1px solid #4B5563", borderRadius:6, cursor:"pointer", fontSize:12, fontWeight:600
                    }}>Close Video</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- WALKING DAY --- */}
        {d.type === "walking" && (
          <div style={{borderRadius:12, overflow:"hidden", border:"1px solid #99F6E4"}}>
            <div style={{padding:"14px 16px", background:"#F0FDFA"}}>
              <div style={{fontWeight:700, fontSize:17, color:"#0D9488", marginBottom:4}}>🚶 Walking Session</div>
              <div style={{fontSize:14, color:"#115E59"}}>
                <strong>Duration:</strong> 15–30 minutes at a comfortable pace
              </div>
            </div>
            <div style={{padding:"14px 16px", background:"white"}}>
              <div style={{fontSize:12, fontWeight:700, color:"#0D9488", marginBottom:6}}>📖 HOW TO DO IT:</div>
              <div style={{fontSize:13, color:"#374151", lineHeight:1.6, marginBottom:10}}>
                Head outside or use a treadmill for a brisk walk. Keep a pace where you can still hold a conversation but feel slightly elevated breathing. Swing your arms naturally. Focus on good posture — chest up, shoulders back.
              </div>
              <div style={{padding:"10px 12px", background:"#F0FDFA", borderRadius:8}}>
                <div style={{fontSize:12, fontWeight:700, color:"#0D9488", marginBottom:2}}>💡 TIPS:</div>
                <div style={{fontSize:12, color:"#115E59", lineHeight:1.4}}>
                  Walking is great active recovery that boosts your metabolism and helps with digestion. Try to get some fresh air if possible! Listen to music, a podcast, or just enjoy the moment.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- REST DAY --- */}
        {d.type === "rest" && (
          <div style={{padding:24, borderRadius:12, background:"#F3F4F6", border:"1px solid #E5E7EB", textAlign:"center"}}>
            <div style={{fontSize:36, marginBottom:8}}>😴</div>
            <div style={{fontWeight:700, fontSize:16, color:"#374151", marginBottom:4}}>Rest Day</div>
            <div style={{fontSize:13, color:"#6B7280"}}>Recover, stretch gently, stay hydrated, and get good sleep. Your muscles grow and repair on rest days!</div>
          </div>
        )}

        {/* Notes */}
        <div style={{marginTop:14}}>
          <div style={{fontSize:13, fontWeight:600, marginBottom:4}}>Notes</div>
          <textarea value={d.notes} onChange={e => updateNotes(selDay, e.target.value)} placeholder="How did it feel? Energy? Any soreness?"
            style={{width:"100%", padding:10, border:"1px solid #D1D5DB", borderRadius:8, fontSize:13, minHeight:60, resize:"vertical", boxSizing:"border-box"}} />
        </div>
      </div>
    );
  }

  // --- CALENDAR VIEW ---
  return (
    <div style={{fontFamily:"system-ui,sans-serif", maxWidth:700, margin:"0 auto", padding:16}}>
      <div style={{marginBottom:6}}>
        <h1 style={{fontSize:20, fontWeight:700, margin:0}}>Weekly Workout Plan</h1>
        <div style={{fontSize:13, color:"#6B7280", marginTop:2}}>Core Strength + Butt & Legs</div>
        <div style={{fontSize:12, color:"#9CA3AF"}}>Simple at-home workouts · No equipment needed · 15–20 minutes each</div>
        <div style={{fontSize:12, color:"#9CA3AF"}}>Feb 23 – Apr 19, 2026 · 8 weeks (4 A/B cycles)</div>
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

      {/* Week type indicator */}
      <div style={{padding:"8px 12px", borderRadius:8, marginBottom:10, background: week.isWeekA ? "#DBEAFE" : "#E0E7FF", fontSize:12}}>
        <strong style={{color: week.isWeekA ? "#1E40AF" : "#3730A3"}}>
          {week.isWeekA ? "Week A" : "Week B"}
        </strong>
        <span style={{color: week.isWeekA ? "#1E40AF" : "#3730A3", opacity:0.8}}>
          {" "}— Alternate A and B so your body doesn't get used to the same routine
        </span>
      </div>

      {/* Schedule overview */}
      <div style={{padding:"8px 12px", borderRadius:8, marginBottom:10, background:"#F9FAFB", border:"1px solid #E5E7EB", fontSize:12}}>
        <div style={{display:"grid", gridTemplateColumns:"auto 1fr", gap:"2px 12px"}}>
          <span style={{color:"#0D9488", fontWeight:600}}>Mon / Wed / Fri:</span><span style={{color:"#374151"}}>🚶 Walking Session</span>
          <span style={{color:"#E11D48", fontWeight:600}}>Tuesday:</span><span style={{color:"#374151"}}>🔥 Core Strength ({week.isWeekA ? "Option A" : "Option B"})</span>
          <span style={{color:"#7C3AED", fontWeight:600}}>Thursday:</span><span style={{color:"#374151"}}>🍑 Butt & Legs ({week.isWeekA ? "Option A" : "Option B"})</span>
          <span style={{color:"#9CA3AF", fontWeight:600}}>Sat / Sun:</span><span style={{color:"#374151"}}>😴 Rest Day</span>
        </div>
      </div>

      {/* Week selector */}
      <div style={{display:"flex", flexWrap:"wrap", gap:4, marginBottom:10}}>
        {data.map((w, i) => {
          const pct = getWeekProgress(i); const sel = selWeek===i+1;
          return (
            <button key={i} onClick={() => setSelWeek(i+1)} style={{
              width:70, height:44, border: sel?"2px solid #4F46E5":"1px solid #D1D5DB",
              borderRadius:6, cursor:"pointer", fontWeight: sel?700:500,
              background: pct===100?"#DCFCE7":sel?"#EEF2FF":"white", fontSize:11,
              display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:1,
              color: pct===100?"#16A34A":"#374151"
            }}>
              <span>Wk {i+1} ({w.isWeekA?"A":"B"})</span>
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
            <div key={di} onClick={() => { if(!isRest){ setSelDay(di); setExpandedEx(null); setShowWarmup(false); }}}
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
                    <span style={{fontSize:11, color:"#9CA3AF"}}>tap to open →</span>
                  </div>
                )}
                {d.type==="walking" && <span style={{padding:"3px 10px", borderRadius:6, fontSize:12, fontWeight:700, background:"#F0FDFA", color:"#0D9488", border:"1px solid #99F6E4"}}>🚶 Walking Session</span>}
                {isRest && <span style={{fontSize:13, color:"#9CA3AF"}}>😴 Rest Day</span>}
              </div>
              {!isRest && (
                <button onClick={e => { e.stopPropagation(); toggleDayDone(di); }} style={{
                  padding:"6px 14px", border:"none", borderRadius:6, cursor:"pointer",
                  background: d.done?"#16A34A":"#F3F4F6", color: d.done?"white":"#6B7280", fontWeight:600, fontSize:12
                }}>{d.done ? "✓" : "Done"}</button>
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
      <div style={{marginTop:12, padding:12, background:"#FFF1F2", borderRadius:10, textAlign:"center", fontSize:13, color:"#E11D48", fontWeight:600}}>
        🌸 You've got this! Stay consistent and enjoy the journey.
      </div>

      <button onClick={exportCSV} style={{marginTop:14, width:"100%", padding:12, background:"#059669", color:"white", border:"none", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:14}}>
        📥 Export All Data as CSV
      </button>
    </div>
  );
}
