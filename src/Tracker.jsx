import { useState, useEffect } from "react";

const WARMUP_PILATES_UPPER = [
  { name: "Marching in Place", duration: "30–45 seconds" },
  { name: "Arm Circles (forward & backward)", duration: "15 sec each direction" },
  { name: "Cat-Cow Stretches (slow)", duration: "30 sec (5–6 reps)" },
  { name: "Standing Hip Circles", duration: "10 circles each direction" },
  { name: "Deep Belly Breathing", duration: "30 sec (4 breaths)" },
];

const WARMUP_PILATES_UPPER_B = [
  { name: "Marching in Place", duration: "30–45 seconds" },
  { name: "Arm Circles (forward & backward)", duration: "15 sec each direction" },
  { name: "Gentle Torso Twists", duration: "30 seconds" },
  { name: "Cat-Cow Stretches (slow)", duration: "30 sec (5–6 reps)" },
  { name: "Deep Belly Breathing", duration: "30 sec (4 breaths)" },
];

const WARMUP_PILATES_LOWER = [
  { name: "Marching in Place", duration: "30–45 seconds" },
  { name: "Leg Swings (front to back)", duration: "10 per leg" },
  { name: "Hip Circles", duration: "10 circles each direction" },
  { name: "Bodyweight Half Squats (slow)", duration: "8–10 reps" },
  { name: "Ankle Rolls", duration: "10 circles each foot" },
];

const WORKOUTS = {
  weekA_core: {
    name: "Hot Pilates (Option A)",
    weekLabel: "Week A",
    color: "#E11D48", bg: "#FFF1F2", border: "#FECDD3",
    warmup: WARMUP_PILATES_UPPER,
    warmupSearchUrl: "https://www.youtube.com/results?search_query=5+minute+warm+up+before+pilates+beginner",
    exercises: [
      { name: "Pilates Hundred (Modified)", sets: 2, reps: "30 seconds",
        videoId: "UaqpuUzs1i8",
        howTo: "Lie on your back with knees bent at 90° (tabletop position). Lift your head, neck, and shoulders off the mat. Extend your arms alongside your body, hovering a few inches off the floor. Pump your arms up and down in small, controlled movements while breathing in for 5 pumps and out for 5 pumps.",
        tips: "Keep your lower back pressed into the mat. If your neck gets tired, rest your head down briefly. For an easier version, keep your feet on the floor with knees bent. Focus on your breathing pattern." },
      { name: "Single Leg Stretch", sets: 2, reps: "8 per leg",
        videoId: "e5KKgeRoG74",
        howTo: "Lie on your back, lift your head and shoulders off the mat. Pull one knee into your chest while extending the other leg out at a 45° angle (or higher for easier). Place your hands on the bent knee. Switch legs in a smooth, controlled motion, pulling the opposite knee in.",
        tips: "Keep your core engaged and lower back flat on the mat. The lower you extend your straight leg, the harder it is — start higher if needed. Move with control, not speed." },
      { name: "Pilates Roll-Up (Modified)", sets: 2, reps: "8 reps",
        videoId: "PGnibcCcAUE",
        howTo: "Lie on your back with arms extended overhead. Slowly curl your chin to your chest, then peel your spine off the mat one vertebra at a time, reaching your arms toward your toes. Slowly roll back down with control, placing each vertebra back on the mat one at a time.",
        tips: "If you can't roll all the way up, only go as far as you can with control. Use your abs, not momentum. Bend your knees slightly if your hamstrings are tight. Think of it as 'peeling' your spine off the floor." },
      { name: "Pilates Criss-Cross", sets: 2, reps: "10 per side",
        videoId: "gzaCxDVQL90",
        howTo: "Lie on your back with hands behind your head, elbows wide. Lift your head and shoulders off the mat. Bring your right elbow toward your left knee while extending your right leg out. Switch sides, bringing your left elbow to your right knee. Alternate in a controlled twisting motion.",
        tips: "Rotate from your ribcage, not just your elbows. Keep both shoulder blades off the mat throughout. The twist comes from your obliques. Go slow — this isn't a bicycle crunch, it's a controlled rotation." },
      { name: "Pilates Swimming", sets: 2, reps: "20 seconds",
        videoId: "bY6ZyiO_7ek",
        howTo: "Lie face down with arms extended overhead and legs straight behind you. Lift your arms, chest, and legs slightly off the mat. Flutter your opposite arm and leg up and down in small, controlled movements (right arm + left leg, then switch), as if you're swimming.",
        tips: "Keep your gaze down to protect your neck. Lift from your back muscles, not by crunching your neck. Keep movements small and controlled. Breathe steadily — inhale for 5 counts, exhale for 5 counts." },
    ],
  },
  weekA_legs: {
    name: "Hot Pilates (Option A)",
    weekLabel: "Week A",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    warmup: WARMUP_PILATES_LOWER,
    warmupSearchUrl: "https://www.youtube.com/results?search_query=5+minute+warm+up+before+pilates+lower+body+beginner",
    exercises: [
      { name: "Pilates Squats with Pulses", sets: 2, reps: "15 reps",
        videoId: "uyj7evsQAuI",
        howTo: "Stand with feet shoulder-width apart, toes slightly turned out. Lower into a squat position (thighs parallel to floor or as low as comfortable). At the bottom, pulse up and down a few inches for 3 pulses, then stand all the way up. That's one rep.",
        tips: "Keep your weight in your heels and chest lifted. The pulses should be small — just a few inches of movement. Squeeze your glutes as you stand up. Hold a chair for balance if needed." },
      { name: "Pilates Glute Bridge with Leg Lift", sets: 2, reps: "10 per leg",
        videoId: "LORVjN2bg5o",
        howTo: "Lie on your back with knees bent, feet flat on the floor. Lift your hips into a bridge position. While holding the bridge, extend one leg straight up toward the ceiling (or at a 45° angle). Lower the leg back down, keeping hips lifted. Complete all reps on one leg, then switch.",
        tips: "Keep your hips level — don't let them drop when you lift a leg. Squeeze your glutes hard to maintain the bridge. If extending the leg fully is too hard, just lift the knee slightly off the ground." },
      { name: "Side-Lying Inner Thigh Lifts", sets: 2, reps: "12 per leg",
        videoId: "-N0ySPkXE08",
        howTo: "Lie on your side. Cross your top leg over and place that foot flat on the floor in front of your bottom leg. Keeping your bottom leg straight, lift it up toward the ceiling as high as you can. Lower slowly. Complete all reps, then switch sides.",
        tips: "This targets the inner thigh of your bottom leg. Keep the movement controlled — no swinging. Point or flex your foot for variation. Prop your head up with your hand for comfort." },
      { name: "Pilates Fire Hydrants", sets: 2, reps: "12 per leg",
        videoId: "9Rrz2R2Y6AQ",
        howTo: "Start on all fours with hands under shoulders and knees under hips. Keeping your knee bent at 90°, lift one leg out to the side until your thigh is roughly parallel to the floor. Lower with control. Complete all reps on one side, then switch.",
        tips: "Keep your hips level — don't lean to the opposite side. Squeeze your glute at the top. Core stays tight throughout. Add small pulses at the top for extra burn." },
      { name: "Standing Pilates Leg Circles", sets: 2, reps: "10 per leg",
        videoId: "pg4WRNkbnjA",
        howTo: "Stand tall, holding a wall or chair for balance. Lift one leg out in front of you slightly. Draw small circles with your leg (about the size of a basketball). Do 10 circles in one direction, then reverse. Switch legs.",
        tips: "Keep your standing leg slightly bent for stability. Engage your core to keep your torso still. The circles should come from your hip joint. Start with small circles and gradually make them bigger as you feel comfortable." },
    ],
  },
  weekB_core: {
    name: "Hot Pilates (Option B)",
    weekLabel: "Week B",
    color: "#E11D48", bg: "#FFF1F2", border: "#FECDD3",
    warmup: WARMUP_PILATES_UPPER_B,
    warmupSearchUrl: "https://www.youtube.com/results?search_query=5+minute+warm+up+before+pilates+beginner",
    exercises: [
      { name: "Pilates Toe Taps", sets: 2, reps: "10 per leg",
        videoId: "KAs2Cgp85LU",
        howTo: "Lie on your back with knees bent at 90° in tabletop position (shins parallel to floor). Keeping your knee bent, slowly lower one foot to tap the floor, then lift it back to tabletop. Alternate legs.",
        tips: "Keep your lower back pressed into the mat throughout — this is the key! If your back arches, you've lowered too far. Move slowly and with control. This is a great beginner core exercise." },
      { name: "Modified Plank Hold", sets: 2, reps: "20–30 sec",
        videoId: "QUAzWJcLCik",
        howTo: "Place your forearms on the ground, elbows under shoulders. Rest on your knees (not toes). Your body should form a straight line from head to knees. Hold the position, keeping your core tight.",
        tips: "Don't let your hips sag or pike up. Breathe normally. Squeeze your glutes. When this feels easy, try lifting to your toes for a full plank." },
      { name: "Pilates Scissor Kicks", sets: 2, reps: "10 per leg",
        videoId: "26xt2OH2B8k",
        howTo: "Lie on your back. Lift both legs toward the ceiling. Lower one leg toward the floor while pulling the other leg gently toward you with both hands. Switch legs in a scissor-like motion, keeping both legs as straight as possible.",
        tips: "Keep your lower back pressed into the mat. Lift your head and shoulders for more challenge, or keep them down for an easier version. The lower the descending leg goes, the harder it is — keep it higher to start." },
      { name: "Side-Lying Oblique Crunch", sets: 2, reps: "10 per side",
        videoId: "pMNWYqYYWs4",
        howTo: "Lie on your side with legs stacked and slightly forward. Place your top hand behind your head. Crunch your top elbow toward your top hip, lifting your upper body sideways. Lower with control. Complete all reps, then switch sides.",
        tips: "The movement is small — focus on squeezing your obliques. Don't pull on your neck. Keep your hips stacked and stable. Breathe out as you crunch up." },
      { name: "Pilates Saw Stretch", sets: 2, reps: "8 per side",
        videoId: "1XcU-WsTcaU",
        howTo: "Sit tall with legs spread wider than hip-width, arms extended to the sides in a T position. Twist your torso to the right, then reach your left hand toward your right foot, 'sawing' past your little toe. Return to center and repeat on the other side.",
        tips: "Sit up as tall as you can before twisting. Keep both sit bones on the floor as you rotate. Exhale as you reach forward, inhale as you return to center. This stretches your hamstrings and spine while working your obliques." },
    ],
  },
  weekB_legs: {
    name: "Hot Pilates (Option B)",
    weekLabel: "Week B",
    color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE",
    warmup: WARMUP_PILATES_LOWER,
    warmupSearchUrl: "https://www.youtube.com/results?search_query=5+minute+warm+up+before+pilates+lower+body+beginner",
    exercises: [
      { name: "Sumo Squat Pulses", sets: 2, reps: "15 reps",
        videoId: "kjlfpqXnyL8",
        howTo: "Stand with feet wider than shoulder-width, toes pointed out at 45°. Lower into a deep squat. At the bottom, pulse up and down a few inches. Stay low the entire time — don't fully stand up between pulses.",
        tips: "Keep your knees tracking over your toes. Stay upright through your torso — don't lean forward. This targets inner thighs and glutes. Squeeze your glutes with each pulse." },
      { name: "Pilates Bridge with Marching", sets: 2, reps: "10 per leg",
        videoId: "KsYwYl13IDc",
        howTo: "Lie on your back with knees bent, feet flat on the floor. Lift your hips into a bridge. While holding the bridge, lift one foot off the floor (marching motion), then place it back down. Alternate legs, keeping hips lifted and stable throughout.",
        tips: "The challenge is keeping your hips level and still while marching. Don't let your hips drop or rock side to side. Squeeze your glutes hard. Start with small lifts and progress to higher marches." },
      { name: "Clamshells", sets: 2, reps: "15 per side",
        videoId: "lp-VUWbFrYg",
        howTo: "Lie on your side with knees bent at 45° and feet together. Keeping your feet touching, lift your top knee as high as you can (like a clamshell opening) without moving your pelvis. Lower slowly. Complete all reps, then switch sides.",
        tips: "Keep your hips stacked — don't roll backward. Squeeze your glute at the top. If it's too easy, wrap a resistance band above your knees." },
      { name: "Pilates Curtsy Lunges", sets: 2, reps: "10 per leg",
        videoId: "nIKCaa2d4Ts",
        howTo: "Stand tall with feet hip-width apart. Step your right foot behind and to the left of your left foot (as if doing a curtsy). Bend both knees to lower down, keeping your chest up. Push through your front foot to return to standing. Complete all reps on one side, then switch.",
        tips: "This targets the outer glutes and inner thighs. Keep your torso upright. Hold a wall or chair for balance if needed. Don't let your front knee extend past your toes." },
      { name: "Side-Lying Leg Circles", sets: 2, reps: "10 per leg",
        videoId: "pg4WRNkbnjA",
        howTo: "Lie on your side with your bottom leg bent for stability. Lift your top leg to hip height. Draw small circles with your top leg — 10 in one direction, then 10 in the reverse direction. Switch sides.",
        tips: "Keep your hips stacked and still — the movement comes only from your leg. Start with small circles and gradually make them bigger. This works the outer thigh and hip stabilizers. Keep your core engaged throughout." },
    ],
  },
};

const TIPS = [
  { icon: "\u{1F525}", title: "Why Warm Up?", text: "Warming up increases blood flow to your muscles, reduces injury risk, and helps you get the most out of every exercise. Never skip it! Even 3 minutes makes a big difference." },
  { icon: "\u2764\uFE0F", title: "What is Hot Pilates?", text: "Hot Pilates is a high-intensity, low-impact workout inspired by traditional Pilates but performed at a faster pace. At home, you can recreate the \u201Chot\u201D element by wearing layers or working out in a warm room. Focus on controlled movements and steady breathing throughout." },
  { icon: "\u{1F4AA}", title: "Progression", text: "After 2\u20133 weeks, gradually increase to 3 rounds or add longer hold times. You can also add light ankle weights for extra challenge. Listen to your body and take it at your own pace!" },
  { icon: "\u2B50", title: "General Reminders", text: "Each session is only 15\u201320 minutes (including warm-up). Always warm up before you start. Rest 30\u201360 seconds between rounds. Click the YouTube links to watch form tutorials before trying each exercise!" },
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

const STORAGE_KEY = "harold_workout_hotpilates_data";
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
    const a = document.createElement("a"); a.href=u; a.download="workout_hot_pilates_tracker.csv"; a.click(); URL.revokeObjectURL(u);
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
                  <a href={wInfo.warmupSearchUrl} target="_blank" rel="noopener noreferrer"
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
        <div style={{fontSize:13, color:"#6B7280", marginTop:2}}>Hot Pilates for Beginners</div>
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
          <span style={{color:"#E11D48", fontWeight:600}}>Tuesday:</span><span style={{color:"#374151"}}>🔥 Hot Pilates ({week.isWeekA ? "Option A" : "Option B"})</span>
          <span style={{color:"#7C3AED", fontWeight:600}}>Thursday:</span><span style={{color:"#374151"}}>🔥 Hot Pilates ({week.isWeekA ? "Option A" : "Option B"})</span>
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
            <div key={di} onClick={() => { if(!isRest){ setSelDay(di); setExpandedEx(null); setShowWarmup(false); setActiveVideo(null); }}}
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
