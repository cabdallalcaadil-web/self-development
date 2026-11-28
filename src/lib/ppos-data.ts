export interface ScheduleBlock {
  time: string;
  timeOptionB: string;
  pillar: "Spiritual" | "Health" | "English" | "Work" | "Web Dev" | "Reset" | "Life" | "Sleep";
  activity: string;
  duration: string;
  phoneRule: string;
}

export interface LearningMilestone {
  id: string;
  stage: string;
  title: string;
  deliverable: string;
  targetHours: number;
  loggedHours: number;
  status: "Not Started" | "In Progress" | "Completed";
}

export interface ExpenseEntry {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  method: "M-Pesa" | "Cash" | "Bank";
  necessary: boolean;
}

export interface DailyLogEntry {
  date: string; // YYYY-MM-DD
  mode: "Ideal" | "Minimum";
  top3: [
    { text: string; done: boolean },
    { text: string; done: boolean },
    { text: string; done: boolean }
  ];
  habits: {
    fajrWake: boolean;
    gymMove: boolean;
    workFirst: boolean;
    studyEnglish: boolean;
    phoneUnder90: boolean;
    logSleep: boolean;
  };
  pomodoros: number;
  webDevHours: number;
  englishMinutes: number;
  phoneMinutes: number;
}

export interface GoalSavings {
  businessCapital: number;
  marriageSavings: number;
  newLaptop: number;
  emergencyBuffer: number;
}

export const BUDGET_CATEGORIES = [
  { name: "Food", budget: 7000, note: "Outside food — prioritize protein + greens" },
  { name: "Water", budget: 1000, note: "Monthly water utility" },
  { name: "Transport", budget: 500, note: "10-min one-way commute" },
  { name: "Internet, airtime & subscriptions", budget: 4000, note: "Keep strict; cut unused subs" },
  { name: "Clothing & personal care", budget: 4000, note: "Personal care & clothing" },
  { name: "Electricity & Gas", budget: 0, note: "Confirmed 0 KSh" },
  { name: "Gym Membership", budget: 0, note: "Update if monthly fee applies" },
] as const;

export const FINANCIAL_PROFILE = {
  salary: 30000,
  serviceIncome: 24000,
  totalIncome: 54000,
  fixedBudget: 16500,
  maxMonthlySavings: 37500,
  debt: 0,
  rent: 0,
  initialSavings: 25000,
  goals: [
    {
      key: "businessCapital" as const,
      name: "Business Capital",
      target: 260000,
      originalDeadline: "1 May 2027",
      realisticDate: "July 2027 (7 mos @ 37.5k/mo)",
      priority: 1,
    },
    {
      key: "marriageSavings" as const,
      name: "Marriage Savings",
      target: 200000,
      originalDeadline: "August 2027",
      realisticDate: "December 2027 (5.3 mos after Goal 1)",
      priority: 2,
    },
    {
      key: "newLaptop" as const,
      name: "New Laptop",
      target: 100000,
      originalDeadline: "1 March 2027",
      realisticDate: "March 2028 (ZBook 14u G6 is capable now)",
      priority: 3,
    },
  ],
};

export const WORKDAY_SCHEDULE: ScheduleBlock[] = [
  { time: "5:00 – 5:30 AM", timeOptionB: "5:00 – 5:20 AM (Fajr) + 5:20–6:30 Nap", pillar: "Spiritual", activity: "Fajr prayer, 500ml water, wash face, change for gym.", duration: "30 min", phoneRule: "DND ON. Zero scrolling." },
  { time: "5:30 – 6:45 AM", timeOptionB: "6:30 – 7:40 AM", pillar: "Health", activity: "Walk to nearby gym, 45–55 min workout, walk home (5 days/wk).", duration: "75 min", phoneRule: "Timer/music only." },
  { time: "6:45 – 7:30 AM", timeOptionB: "7:40 – 8:15 AM", pillar: "Reset", activity: "Shower + high-protein breakfast.", duration: "45 min", phoneRule: "Phone away." },
  { time: "7:30 – 8:30 AM", timeOptionB: "8:15 – 8:35 AM (20m English)", pillar: "English", activity: "25 min English (read docs aloud + listen) + 35 min calm prep.", duration: "60 min", phoneRule: "Study audio only." },
  { time: "8:30 – 9:00 AM", timeOptionB: "8:35 – 9:00 AM", pillar: "Work", activity: "15 min prep + 10 min commute → Arrive at office by 9:00 AM.", duration: "30 min", phoneRule: "No browsing." },
  { time: "9:00 – 11:00 AM", timeOptionB: "9:00 – 11:00 AM", pillar: "Work", activity: "100% Job Focus: expense tracking, Excel analysis & monthly reports.", duration: "120 min", phoneRule: "Phone in bag on silent." },
  { time: "11:00 AM – 12:30 PM", timeOptionB: "11:00 AM – 12:30 PM", pillar: "Web Dev", activity: "3 × 25-min Pomodoros on office PC/ZBook (Study Browser Profile).", duration: "90 min", phoneRule: "100% Phone-Free." },
  { time: "12:30 – 1:30 PM", timeOptionB: "12:30 – 1:30 PM", pillar: "Reset", activity: "Lunch + Dhuhr prayer + short walk/stretch.", duration: "60 min", phoneRule: "WhatsApp check: max 10 min." },
  { time: "1:30 – 3:30 PM", timeOptionB: "1:30 – 3:30 PM", pillar: "Web Dev", activity: "4 × 25-min Pomodoros coding & building real projects.", duration: "120 min", phoneRule: "100% Phone-Free." },
  { time: "3:30 – 4:10 PM", timeOptionB: "3:30 – 4:10 PM", pillar: "Work", activity: "Final afternoon job check, Asr prep, set tomorrow's Top 3.", duration: "40 min", phoneRule: "Phone in bag." },
  { time: "4:10 – 5:30 PM", timeOptionB: "4:10 – 5:30 PM", pillar: "Reset", activity: "10 min commute home, Asr prayer, rest / groceries.", duration: "80 min", phoneRule: "WhatsApp check: max 10 min." },
  { time: "5:30 – 6:45 PM", timeOptionB: "5:30 – 6:45 PM", pillar: "Web Dev", activity: "60 min practice, debugging & GitHub push on HP ZBook.", duration: "75 min", phoneRule: "100% Phone-Free." },
  { time: "6:45 – 8:30 PM", timeOptionB: "6:45 – 8:30 PM", pillar: "Life", activity: "Maghrib/Isha, dinner, family, controlled entertainment.", duration: "105 min", phoneRule: "Max 45 min total leisure." },
  { time: "8:30 – 9:15 PM", timeOptionB: "8:30 – 10:15 PM", pillar: "Reset", activity: "Log expenses (2m), pack gym bag, Digital Sunset at 8:30 PM.", duration: "45 min", phoneRule: "Phone charges out of reach." },
  { time: "9:15 – 9:45 PM", timeOptionB: "10:15 – 11:00 PM", pillar: "Sleep", activity: "Screen-free wind-down → Lights out (7 hrs total sleep).", duration: "30 min", phoneRule: "Phone out of reach." },
];

export const DEFAULT_MILESTONES: LearningMilestone[] = [
  { id: "m1", stage: "Weeks 1–2", title: "HTML5 & Semantic Structure", deliverable: "Multi-section personal profile page", targetHours: 45, loggedHours: 0, status: "In Progress" },
  { id: "m2", stage: "Weeks 3–4", title: "CSS3, Flexbox, Grid & Responsive", deliverable: "Project 1: Responsive Business Landing Page", targetHours: 50, loggedHours: 0, status: "Not Started" },
  { id: "m3", stage: "Weeks 5–8", title: "JavaScript Basics & DOM", deliverable: "Interactive Quiz / To-Do DOM App", targetHours: 90, loggedHours: 0, status: "Not Started" },
  { id: "m4", stage: "Weeks 9–12", title: "JS Arrays, Objects & LocalStorage", deliverable: "Project 2: Personal Expense Tracker Web App", targetHours: 90, loggedHours: 0, status: "Not Started" },
  { id: "m5", stage: "Weeks 13–16", title: "Git, GitHub & Fetch API", deliverable: "Project 3: Live API Dashboard deployed online", targetHours: 80, loggedHours: 0, status: "Not Started" },
  { id: "m6", stage: "Weeks 17–24", title: "React or Node.js Capstone", deliverable: "Project 4: Full Job-Ready Portfolio Capstone", targetHours: 160, loggedHours: 0, status: "Not Started" },
];

export const SEQUENTIAL_SKILLS = [
  { order: 1, name: "Web Development", priority: "HIGH", status: "Active", timeline: "Months 1–6", gate: "4+ deployed GitHub projects built independently" },
  { order: 2, name: "Programming", priority: "MEDIUM", status: "Locked", timeline: "Months 7–9", gate: "Unlocks after Web Dev Exit Gate" },
  { order: 3, name: "Graphic Design", priority: "MEDIUM", status: "Locked", timeline: "Months 10–11", gate: "Unlocks after Programming" },
  { order: 4, name: "IT Support", priority: "MEDIUM", status: "Locked", timeline: "Month 12+", gate: "Unlocks after Graphic Design" },
];

export const PHONE_RULES = [
  { context: "Morning (5:00–8:30 AM)", rule: "DND ON. Alarm across room. No social/video before gym." },
  { context: "Office Hours (9:00–4:10 PM)", rule: "Phone in bag on silent. Check WhatsApp only at 12:30 PM & 4:10 PM." },
  { context: "Learning Hours", rule: "100% phone-free deep work during 25-min Pomodoros." },
  { context: "Night (8:30 PM+)", rule: "Digital Sunset at 8:30 PM. Phone charges outside arm's reach." },
  { context: "YouTube", rule: "Blocked on phone Mon–Sat study/work hours. Max 30m after 6:45 PM; autoplay OFF." },
  { context: "Games", rule: "Uninstall/remove addictive mobile games Mon–Sat. Sunday max 45 min." },
  { context: "WhatsApp", rule: "Batch-check 3x/day only (12:30, 4:30, 7:30 PM). Mute noisy groups." },
  { context: "Notifications", rule: "Turn OFF all banners/badges except phone calls & alarms." },
];

export const GYM_SPLIT = [
  { day: "Monday", focus: "Upper Body Push", exercises: "Bench/Pushups, Overhead Press, Incline Press, Triceps + 10m walk", duration: "50 min" },
  { day: "Tuesday", focus: "Lower Body", exercises: "Squats/Leg Press, Lunges, Hamstring Curls, Calves, Core", duration: "50 min" },
  { day: "Wednesday", focus: "Active Recovery", exercises: "20-min brisk walk + mobility stretching (No heavy lifting)", duration: "20 min" },
  { day: "Thursday", focus: "Upper Body Pull", exercises: "Lat Pulldown/Pullups, Rows, Face Pulls, Bicep Curls + 10m walk", duration: "50 min" },
  { day: "Friday", focus: "Full Body Strength", exercises: "Deadlift/RDL, Goblet Squat, Dumbbell Press, Rows, Core", duration: "50 min" },
  { day: "Saturday", focus: "Conditioning & Arms", exercises: "25 min moderate cardio + 20 min arms/shoulders/core", duration: "45 min" },
  { day: "Sunday", focus: "Full Rest", exercises: "Rest, recovery, Weekly Review, pack Monday gym bag", duration: "Rest" },
];

export const FIRST_7_DAYS = [
  { id: "d1", day: "Day 1", task: "Install app blockers, turn off notifications, delete games, set up 3 finance buckets." },
  { id: "d2", day: "Day 2", task: "Arrive 9:00 AM, finish work first, set up VS Code + Study Browser Profile, 4 Pomodoros." },
  { id: "d3", day: "Day 3", task: "5:00 AM Fajr, morning gym, 4 hrs Web Dev, 25 min English." },
  { id: "d4", day: "Day 4", task: "Charge phone across room at 8:30 PM, lights out by 9:45 PM (7h sleep)." },
  { id: "d5", day: "Day 5", task: "Audit screen time and tighten any app that leaked time." },
  { id: "d6", day: "Day 6", task: "Complete 5th gym session + build mini HTML/CSS page on HP ZBook." },
  { id: "d7", day: "Day 7 (Sun)", task: "Run first 30-min Sunday Weekly Review (Pomodoros, gym, expenses, screen time)." },
];
