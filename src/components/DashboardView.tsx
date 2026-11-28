"use client";

import {
  CheckSquare,
  Square,
  ShieldAlert,
  Wallet,
  Smartphone,
  Code2,
  Flame,
  Dumbbell,
} from "lucide-react";
import { DailyLogEntry, FINANCIAL_PROFILE } from "@/lib/ppos-data";
import { PPOSState } from "@/lib/use-ppos-store";

interface DashboardViewProps {
  state: PPOSState;
  todayLog: DailyLogEntry;
  updateTodayLog: (updater: (prev: DailyLogEntry) => DailyLogEntry) => void;
  onNavigate: (tab: string) => void;
}

export function DashboardView({
  state,
  todayLog,
  updateTodayLog,
  onNavigate,
}: DashboardViewProps) {
  const habitCount = Object.values(todayLog.habits).filter(Boolean).length;
  const totalBudget = state.budgetCategories.reduce((s, c) => s + c.budget, 0);
  const spentTotal = state.expenses.reduce((s, e) => s + e.amount, 0);
  const budgetLeft = totalBudget - spentTotal;
  const totalGoalSaved =
    state.goalSavings.businessCapital +
    state.goalSavings.marriageSavings +
    state.goalSavings.newLaptop;
  const totalWebDevHours = state.milestones.reduce((s, m) => s + m.loggedHours, 0) + todayLog.webDevHours;

  return (
    <div className="space-y-6">
      {/* Mode & Anti-Spiral Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-800/40 bg-gradient-to-r from-gray-900 via-gray-900 to-emerald-950/30 p-5 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <Flame className="h-4 w-4" />
            Strict but Sustainable Operating Mode
          </div>
          <h2 className="mt-1 text-xl font-bold text-white">
            Command Center — {todayLog.date}
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Never Miss Twice: if energy is low, switch to{" "}
            <span className="font-medium text-amber-300">Minimum Day</span> instead of quitting.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg bg-gray-950/80 p-1 border border-gray-800">
          {(["Ideal", "Minimum"] as const).map((m) => (
            <button
              key={m}
              onClick={() => updateTodayLog((prev) => ({ ...prev, mode: m }))}
              className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${
                todayLog.mode === m
                  ? m === "Ideal"
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {m} Day
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div
          onClick={() => onNavigate("finance")}
          className="cursor-pointer rounded-xl border border-gray-800 bg-gray-900/90 p-4 hover:border-blue-700/60 transition"
        >
          <div className="flex items-center justify-between text-xs font-medium text-gray-400">
            <span>Goal Vault + Buffer</span>
            <Wallet className="h-4 w-4 text-blue-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {(totalGoalSaved + state.goalSavings.emergencyBuffer).toLocaleString()} KSh
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Service Lock: <span className="text-emerald-400">24,000 KSh/mo</span> • Budget Left:{" "}
            <span className={budgetLeft >= 0 ? "text-emerald-400" : "text-rose-400"}>
              {budgetLeft.toLocaleString()} KSh
            </span>
          </div>
        </div>

        <div
          onClick={() => onNavigate("habits")}
          className="cursor-pointer rounded-xl border border-gray-800 bg-gray-900/90 p-4 hover:border-emerald-700/60 transition"
        >
          <div className="flex items-center justify-between text-xs font-medium text-gray-400">
            <span>Today&apos;s Habit Score</span>
            <Dumbbell className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white">{habitCount} / 6</div>
          <div className="mt-1 text-xs text-gray-400">
            Pomodoros: <span className="text-white font-medium">{todayLog.pomodoros}</span> • Target: ≥ 5/6
          </div>
        </div>

        <div
          onClick={() => onNavigate("learning")}
          className="cursor-pointer rounded-xl border border-gray-800 bg-gray-900/90 p-4 hover:border-purple-700/60 transition"
        >
          <div className="flex items-center justify-between text-xs font-medium text-gray-400">
            <span>Web Dev (Priority #1)</span>
            <Code2 className="h-4 w-4 text-purple-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white">{totalWebDevHours.toFixed(1)} hrs</div>
          <div className="mt-1 text-xs text-gray-400">
            Today: {todayLog.webDevHours.toFixed(1)}h / 4.0h • English: {todayLog.englishMinutes}m / 25m
          </div>
        </div>

        <div
          onClick={() => onNavigate("habits")}
          className="cursor-pointer rounded-xl border border-gray-800 bg-gray-900/90 p-4 hover:border-amber-700/60 transition"
        >
          <div className="flex items-center justify-between text-xs font-medium text-gray-400">
            <span>Phone Screen Time</span>
            <Smartphone className="h-4 w-4 text-amber-400" />
          </div>
          <div
            className={`mt-2 text-2xl font-bold ${
              todayLog.phoneMinutes <= 90
                ? "text-emerald-400"
                : todayLog.phoneMinutes <= 150
                ? "text-amber-400"
                : "text-rose-400"
            }`}
          >
            {todayLog.phoneMinutes} min
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Cap: ≤ 90 min/day (from 6–7 hrs/day)
          </div>
        </div>
      </div>

      {/* Rule of 3 + Quick Guardrails */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">
              Daily Top 3 Tasks (Rule of 3)
            </h3>
            <span className="text-xs text-gray-400">
              No YouTube or games until all 3 are checked
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {todayLog.top3.map((task, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-lg border border-gray-800 bg-gray-950/60 p-3"
              >
                <button
                  onClick={() =>
                    updateTodayLog((prev) => {
                      const nextTop3 = [...prev.top3] as DailyLogEntry["top3"];
                      nextTop3[idx] = { ...nextTop3[idx], done: !nextTop3[idx].done };
                      return { ...prev, top3: nextTop3 };
                    })
                  }
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  {task.done ? (
                    <CheckSquare className="h-5 w-5" />
                  ) : (
                    <Square className="h-5 w-5 text-gray-500" />
                  )}
                </button>
                <input
                  type="text"
                  value={task.text}
                  onChange={(e) =>
                    updateTodayLog((prev) => {
                      const nextTop3 = [...prev.top3] as DailyLogEntry["top3"];
                      nextTop3[idx] = { ...nextTop3[idx], text: e.target.value };
                      return { ...prev, top3: nextTop3 };
                    })
                  }
                  className={`w-full bg-transparent text-sm outline-none ${
                    task.done ? "line-through text-gray-500" : "text-gray-100"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-semibold text-white">Non-Negotiable Rules</h3>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-gray-300">
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/80">
              <span className="font-semibold text-white">1. Office Work First:</span> Finish company Excel/expenses (9:00–11:00 AM) before Web Dev.
            </li>
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/80">
              <span className="font-semibold text-white">2. Sequential Focus:</span> 100% Web Development on your HP ZBook 14u G6 before other skills.
            </li>
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/80">
              <span className="font-semibold text-white">3. Service Income Lock:</span> 24,000 KSh/mo goes straight to Goal Vault.
            </li>
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/80">
              <span className="font-semibold text-white">4. Digital Sunset:</span> Phone charges out of reach at 8:30 PM.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
