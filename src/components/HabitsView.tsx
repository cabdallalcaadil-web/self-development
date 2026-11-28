"use client";

import { CheckCircle2, Circle, Smartphone, Award } from "lucide-react";
import { DailyLogEntry } from "@/lib/ppos-data";

interface HabitsViewProps {
  todayLog: DailyLogEntry;
  allLogs: Record<string, DailyLogEntry>;
  updateTodayLog: (updater: (prev: DailyLogEntry) => DailyLogEntry) => void;
}

const HABIT_ITEMS: { key: keyof DailyLogEntry["habits"]; label: string; desc: string }[] = [
  { key: "fajrWake", label: "1. Fajr & Wake On Time", desc: "5:00 AM Fajr + no oversleeping past target" },
  { key: "gymMove", label: "2. Gym / Minimum Movement", desc: "50-min gym session OR 15-min walk on Minimum Day" },
  { key: "workFirst", label: "3. Office Work First", desc: "Completed company expenses & Excel before studying" },
  { key: "studyEnglish", label: "4. Web Dev + 25m English", desc: "4h Ideal (or 25m Minimum) + 25m English" },
  { key: "phoneUnder90", label: "5. Phone ≤ 90 Minutes", desc: "Zero phone during deep work + Digital Sunset 8:30 PM" },
  { key: "logSleep", label: "6. Expenses Logged & Sleep", desc: "2-min expense log + lights out on time (7h sleep)" },
];

export function HabitsView({ todayLog, allLogs, updateTodayLog }: HabitsViewProps) {
  const score = Object.values(todayLog.habits).filter(Boolean).length;
  const recentLogs = Object.values(allLogs)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 14);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 6-Habit Checklist */}
        <div className="lg:col-span-2 rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-emerald-400" />
              <h3 className="text-base font-semibold text-white">
                Daily 6-Habit Accountability Checklist
              </h3>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                score >= 5
                  ? "bg-emerald-500/20 text-emerald-300"
                  : score >= 3
                  ? "bg-amber-500/20 text-amber-300"
                  : "bg-gray-800 text-gray-300"
              }`}
            >
              Score: {score} / 6 ({Math.round((score / 6) * 100)}%)
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HABIT_ITEMS.map((item) => {
              const checked = todayLog.habits[item.key];
              return (
                <button
                  key={item.key}
                  onClick={() =>
                    updateTodayLog((prev) => ({
                      ...prev,
                      habits: { ...prev.habits, [item.key]: !prev.habits[item.key] },
                    }))
                  }
                  className={`flex items-start gap-3 rounded-lg border p-3 text-left transition ${
                    checked
                      ? "border-emerald-700/70 bg-emerald-950/30"
                      : "border-gray-800 bg-gray-950/60 hover:border-gray-700"
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                  )}
                  <div>
                    <div className="text-sm font-semibold text-white">{item.label}</div>
                    <div className="mt-0.5 text-xs text-gray-400">{item.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Daily Metrics Input */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-semibold text-white">Today&apos;s Metrics</h3>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400">
              Phone Screen Time (minutes) — Target ≤ 90
            </label>
            <input
              type="number"
              min={0}
              value={todayLog.phoneMinutes}
              onChange={(e) => {
                const val = Math.max(0, Number(e.target.value) || 0);
                updateTodayLog((prev) => ({
                  ...prev,
                  phoneMinutes: val,
                  habits: { ...prev.habits, phoneUnder90: val > 0 && val <= 90 },
                }));
              }}
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400">
              Web Dev Hours Today — Target 4.0 hrs
            </label>
            <input
              type="number"
              min={0}
              step={0.5}
              value={todayLog.webDevHours}
              onChange={(e) =>
                updateTodayLog((prev) => ({
                  ...prev,
                  webDevHours: Math.max(0, Number(e.target.value) || 0),
                }))
              }
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400">
              English Practice (minutes) — Target 25 min
            </label>
            <input
              type="number"
              min={0}
              value={todayLog.englishMinutes}
              onChange={(e) =>
                updateTodayLog((prev) => ({
                  ...prev,
                  englishMinutes: Math.max(0, Number(e.target.value) || 0),
                }))
              }
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <h3 className="text-base font-semibold text-white">Recent Daily Logs</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xs uppercase text-gray-400">
                <th className="py-2 pr-4">Date</th>
                <th className="py-2 pr-4">Mode</th>
                <th className="py-2 pr-4">Habit Score</th>
                <th className="py-2 pr-4">Pomodoros</th>
                <th className="py-2 pr-4">Web Dev</th>
                <th className="py-2">Phone (min)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/70">
              {recentLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-4 text-center text-gray-500">
                    Start checking habits above to build your daily streak.
                  </td>
                </tr>
              ) : (
                recentLogs.map((log) => {
                  const s = Object.values(log.habits).filter(Boolean).length;
                  return (
                    <tr key={log.date}>
                      <td className="py-2 pr-4 font-medium text-white">{log.date}</td>
                      <td className="py-2 pr-4 text-gray-300">{log.mode}</td>
                      <td className="py-2 pr-4 font-semibold text-emerald-400">{s} / 6</td>
                      <td className="py-2 pr-4 text-gray-300">{log.pomodoros}</td>
                      <td className="py-2 pr-4 text-gray-300">{log.webDevHours.toFixed(1)}h</td>
                      <td
                        className={`py-2 font-medium ${
                          log.phoneMinutes <= 90 ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {log.phoneMinutes} min
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
