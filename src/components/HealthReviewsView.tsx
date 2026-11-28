"use client";

import { Dumbbell, Utensils, CheckSquare, Square, CalendarCheck, Target } from "lucide-react";
import { FIRST_7_DAYS, GYM_SPLIT } from "@/lib/ppos-data";

interface HealthReviewsViewProps {
  mode: "health" | "reviews";
  workoutDoneDays: Record<string, boolean>;
  sevenDayDone: Record<string, boolean>;
  thirtyDayDone: Record<string, boolean>;
  weeklyReviewDone: Record<string, boolean>;
  monthlyReviewDone: Record<string, boolean>;
  onToggleWorkout: (day: string) => void;
  onToggleSevenDay: (id: string) => void;
  onToggleThirtyDay: (id: string) => void;
  onToggleWeeklyReview: (id: string) => void;
  onToggleMonthlyReview: (id: string) => void;
}

const WEEKLY_REVIEW_ITEMS = [
  { id: "wr1", text: "1. Calculate Average Habit Score (>= 5.0 / 6.0)" },
  { id: "wr2", text: "2. Audit Weekly Average Phone Screen Time (<= 90 min/day)" },
  { id: "wr3", text: "3. Verify 20–24 hrs Web Dev + GitHub commits" },
  { id: "wr4", text: "4. Reconcile all expenses against monthly budget" },
  { id: "wr5", text: "5. Confirm 5 gym sessions + write next week's Top 3 Priorities" },
];

const FIRST_30_DAYS = [
  { id: "m1w1", label: "Week 1", text: "Install phone blockers, browser profiles, 3 finance buckets & sleep anchor." },
  { id: "m1w2", label: "Week 2", text: "Hit 5 gym sessions + 20 hrs Web Dev (HTML/CSS) + daily expense logging." },
  { id: "m1w3", label: "Week 3", text: "Build Project 1 (Responsive Website); drop phone usage below 2.5 hrs/day." },
  { id: "m1w4", label: "Week 4", text: "Deploy Project 1 to GitHub Pages, lock 37,500 KSh savings & run Monthly Review." },
];

const MONTHLY_REVIEW_ITEMS = [
  { id: "mr1", text: "1. Verify 24,000 KSh Service Income + Salary Surplus deposited to Goal Vault." },
  { id: "mr2", text: "2. Review Web Dev project shipped this month & update Learning Roadmap hours." },
  { id: "mr3", text: "3. Check 30-day average sleep (7h), gym sessions (18–20), and phone screen time." },
  { id: "mr4", text: "4. Set next month's 3 major targets across Work, Learning, Finance & Health." },
];

export function HealthReviewsView({
  mode,
  workoutDoneDays,
  sevenDayDone,
  thirtyDayDone,
  weeklyReviewDone,
  monthlyReviewDone,
  onToggleWorkout,
  onToggleSevenDay,
  onToggleThirtyDay,
  onToggleWeeklyReview,
  onToggleMonthlyReview,
}: HealthReviewsViewProps) {
  if (mode === "health") {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-emerald-400" />
            <h3 className="text-base font-semibold text-white">
              5-Day Sustainable Gym Split (Gym Near Home • 45–55 min)
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {GYM_SPLIT.map((g) => {
              const done = !!workoutDoneDays[g.day];
              return (
                <button
                  key={g.day}
                  onClick={() => onToggleWorkout(g.day)}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition ${
                    done
                      ? "border-emerald-700/70 bg-emerald-950/30"
                      : "border-gray-800 bg-gray-950/60 hover:border-gray-700"
                  }`}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{g.day}:</span>
                      <span className="text-sm text-emerald-300">{g.focus}</span>
                      <span className="text-xs text-gray-400">({g.duration})</span>
                    </div>
                    <div className="mt-1 text-xs text-gray-400">{g.exercises}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center gap-2">
            <Utensils className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-semibold text-white">
              Outside-Food Nutrition Rules (7,000 KSh/Month)
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              { title: "1. Protein Anchor", text: "Every main meal includes eggs, beans/ndengu, chicken, beef, fish, or milk." },
              { title: "2. Plate Rule", text: "Half greens (sukuma/cabbage), quarter protein, quarter carbs (no double starch)." },
              { title: "3. Zero Liquid Calories", text: "Replace sodas and sweet juices with water or unsweetened tea." },
              { title: "4. 2-Hour Sleep Cutoff", text: "Finish dinner by 7:45 PM so digestion does not hurt your 7-hour sleep." },
            ].map((n) => (
              <div key={n.title} className="rounded-lg border border-gray-800 bg-gray-950/60 p-3">
                <div className="text-sm font-semibold text-white">{n.title}</div>
                <div className="mt-1 text-xs text-gray-400">{n.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 12-Month Vision */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-purple-400" />
          <h3 className="text-base font-semibold text-white">12-Month Vision (5 Life Pillars)</h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { area: "Work & Career", goal: "Upgrade Excel reporting + 4–6 Web Dev projects for higher-value roles." },
            { area: "Learning", goal: "Complete Web Dev + start Programming; functional intermediate English." },
            { area: "Finance", goal: "Protect 288k/yr Service Income + reach ~360k–450k KSh goal savings." },
            { area: "Health", goal: "4–5 gym sessions/wk, 7h sleep, clean outside-food habits." },
            { area: "Discipline", goal: "Phone <= 90 min/day; >= 85% Minimum-Day compliance." },
          ].map((v) => (
            <div key={v.area} className="rounded-lg border border-gray-800 bg-gray-950/60 p-3">
              <div className="text-xs font-bold uppercase text-purple-300">{v.area}</div>
              <div className="mt-1 text-xs text-gray-300">{v.goal}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* First 7 Days */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-blue-400" />
            <h3 className="text-base font-semibold text-white">First 7-Day Implementation Plan</h3>
          </div>
          <div className="mt-4 space-y-2.5">
            {FIRST_7_DAYS.map((d) => {
              const done = !!sevenDayDone[d.id];
              return (
                <button
                  key={d.id}
                  onClick={() => onToggleSevenDay(d.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                    done
                      ? "border-emerald-700/70 bg-emerald-950/30"
                      : "border-gray-800 bg-gray-950/60"
                  }`}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                  )}
                  <div>
                    <span className="text-sm font-semibold text-white">{d.day}: </span>
                    <span className="text-sm text-gray-300">{d.task}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* First 30 Days */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <h3 className="text-base font-semibold text-white">First 30-Day Action Plan</h3>
          <div className="mt-4 space-y-2.5">
            {FIRST_30_DAYS.map((w) => {
              const done = !!thirtyDayDone[w.id];
              return (
                <button
                  key={w.id}
                  onClick={() => onToggleThirtyDay(w.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                    done
                      ? "border-emerald-700/70 bg-emerald-950/30"
                      : "border-gray-800 bg-gray-950/60"
                  }`}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                  )}
                  <div>
                    <span className="text-sm font-semibold text-white">{w.label}: </span>
                    <span className="text-sm text-gray-300">{w.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Sunday Weekly Review */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <h3 className="text-base font-semibold text-white">
            Sunday Weekly Review Checklist (30 Min)
          </h3>
          <div className="mt-4 space-y-2.5">
            {WEEKLY_REVIEW_ITEMS.map((item) => {
              const done = !!weeklyReviewDone[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => onToggleWeeklyReview(item.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                    done
                      ? "border-blue-700/70 bg-blue-950/30"
                      : "border-gray-800 bg-gray-950/60"
                  }`}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                  )}
                  <span className="text-sm text-gray-200">{item.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Monthly Review */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <h3 className="text-base font-semibold text-white">
            Monthly Review Checklist (1st of Month • 45 Min)
          </h3>
          <div className="mt-4 space-y-2.5">
            {MONTHLY_REVIEW_ITEMS.map((item) => {
              const done = !!monthlyReviewDone[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => onToggleMonthlyReview(item.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                    done
                      ? "border-purple-700/70 bg-purple-950/30"
                      : "border-gray-800 bg-gray-950/60"
                  }`}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-purple-400" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                  )}
                  <span className="text-sm text-gray-200">{item.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Eisenhower Matrix */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <h3 className="text-base font-semibold text-white">Eisenhower Matrix (Daily Filter)</h3>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            { q: "Q1: Urgent + Important", ex: "Company expense tracking, Excel analysis, monthly reports", rule: "Do first (9:00–11:00 AM)" },
            { q: "Q2: Not Urgent + Important", ex: "Web Dev, Gym, English, Savings transfers, Weekly Review", rule: "Schedule & fiercely protect" },
            { q: "Q3: Urgent + Not Important", ex: "Random WhatsApp pings, non-essential favors", rule: "Batch 3x/day only" },
            { q: "Q4: Not Urgent + Not Important", ex: "Mobile games, endless YouTube, aimless browsing", rule: "Eliminate / cap at evening" },
          ].map((m) => (
            <div key={m.q} className="rounded-lg border border-gray-800 bg-gray-950/60 p-3.5">
              <div className="text-sm font-bold text-white">{m.q}</div>
              <div className="mt-1 text-xs text-gray-400">{m.ex}</div>
              <div className="mt-2 text-xs font-semibold text-emerald-400">Rule: {m.rule}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
