"use client";

import { useRef, useState } from "react";
import {
  LayoutDashboard,
  Clock,
  CheckCircle2,
  Code2,
  Wallet,
  Dumbbell,
  CalendarCheck,
  Menu,
  X,
  Shield,
  Sun,
  Moon,
  Download,
  Upload,
} from "lucide-react";
import { usePPOSStore } from "@/lib/use-ppos-store";
import { DashboardView } from "@/components/DashboardView";
import { SchedulePhoneView } from "@/components/SchedulePhoneView";
import { HabitsView } from "@/components/HabitsView";
import { LearningView } from "@/components/LearningView";
import { FinanceView } from "@/components/FinanceView";
import { HealthReviewsView } from "@/components/HealthReviewsView";

const NAV_ITEMS = [
  { id: "dashboard", label: "Command Center", icon: LayoutDashboard },
  { id: "schedule", label: "Schedule & Pomodoro", icon: Clock },
  { id: "habits", label: "Habits & Phone", icon: CheckCircle2 },
  { id: "learning", label: "Learning Roadmap", icon: Code2 },
  { id: "finance", label: "Finance & Goals", icon: Wallet },
  { id: "health", label: "Health & Nutrition", icon: Dumbbell },
  { id: "reviews", label: "Reviews & 7-Day Plan", icon: CalendarCheck },
] as const;

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    state,
    hydrated,
    today,
    todayLog,
    toggleTheme,
    updateTodayLog,
    addExpense,
    deleteExpense,
    addBudgetCategory,
    updateBudgetCategoryAmount,
    deleteBudgetCategory,
    updateMilestone,
    addGoalDeposit,
    toggleSevenDay,
    toggleThirtyDay,
    toggleWeeklyReview,
    toggleMonthlyReview,
    toggleWorkoutDay,
    toggleEnglishItem,
    importState,
  } = usePPOSStore();

  const handleCompletePomodoro = (category: "Web Dev" | "Work" | "English") => {
    updateTodayLog((prev) => ({
      ...prev,
      pomodoros: prev.pomodoros + 1,
      webDevHours: category === "Web Dev" ? Number((prev.webDevHours + 0.5).toFixed(1)) : prev.webDevHours,
      englishMinutes: category === "English" ? prev.englishMinutes + 25 : prev.englishMinutes,
    }));
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `self-development-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        try {
          importState(reader.result);
        } catch {
          alert("Invalid backup file.");
        }
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b1120] text-gray-400">
        Loading Self Development OS...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-gray-100">
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-gray-800 bg-gray-950 p-4 transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Self Development</div>
              <div className="text-[11px] text-emerald-400">Productivity OS</div>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-gray-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600/20 text-blue-300 border border-blue-700/50"
                    : "text-gray-400 hover:bg-gray-900 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-8 rounded-xl border border-gray-800 bg-gray-900/70 p-3 text-xs text-gray-400">
          <div className="font-semibold text-white">12-Month Vision</div>
          <div className="mt-1">
            Job-ready Web Dev • 7h Sleep • Phone ≤ 90m • 5x/wk Gym • Protected 24k KSh Service Income
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between border-b border-gray-800 bg-gray-950/80 px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-gray-800 p-1.5 text-gray-300 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-bold text-white">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-gray-400 sm:inline mr-2">
              HP ZBook 14u G6 • {today}
            </span>

            <button
              onClick={handleExportBackup}
              title="Export JSON Backup"
              className="flex items-center gap-1 rounded-lg border border-gray-800 bg-gray-900/90 px-2.5 py-1.5 text-xs font-medium text-gray-300 hover:border-gray-700"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Backup</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              title="Restore JSON Backup"
              className="flex items-center gap-1 rounded-lg border border-gray-800 bg-gray-900/90 px-2.5 py-1.5 text-xs font-medium text-gray-300 hover:border-gray-700"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Restore</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportBackup}
              className="hidden"
            />

            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark/Light Theme"
              title={state.theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="rounded-lg border border-gray-800 bg-gray-900/90 p-2 text-amber-400 hover:border-gray-700 transition"
            >
              {state.theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4 text-blue-500" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === "dashboard" && (
            <DashboardView
              state={state}
              todayLog={todayLog}
              updateTodayLog={updateTodayLog}
              onNavigate={setActiveTab}
            />
          )}
          {activeTab === "schedule" && (
            <SchedulePhoneView
              pomodorosToday={todayLog.pomodoros}
              onCompletePomodoro={handleCompletePomodoro}
            />
          )}
          {activeTab === "habits" && (
            <HabitsView
              todayLog={todayLog}
              allLogs={state.logs}
              updateTodayLog={updateTodayLog}
            />
          )}
          {activeTab === "learning" && (
            <LearningView
              milestones={state.milestones}
              englishChecklist={state.englishChecklist}
              onUpdateMilestone={updateMilestone}
              onToggleEnglish={toggleEnglishItem}
            />
          )}
          {activeTab === "finance" && (
            <FinanceView
              state={state}
              today={today}
              onAddExpense={addExpense}
              onDeleteExpense={deleteExpense}
              onAddBudgetCategory={addBudgetCategory}
              onUpdateBudgetCategory={updateBudgetCategoryAmount}
              onDeleteBudgetCategory={deleteBudgetCategory}
              onAddGoalDeposit={addGoalDeposit}
            />
          )}
          {activeTab === "health" && (
            <HealthReviewsView
              mode="health"
              workoutDoneDays={state.workoutDoneDays}
              sevenDayDone={state.sevenDayDone}
              thirtyDayDone={state.thirtyDayDone}
              weeklyReviewDone={state.weeklyReviewDone}
              monthlyReviewDone={state.monthlyReviewDone}
              onToggleWorkout={toggleWorkoutDay}
              onToggleSevenDay={toggleSevenDay}
              onToggleThirtyDay={toggleThirtyDay}
              onToggleWeeklyReview={toggleWeeklyReview}
              onToggleMonthlyReview={toggleMonthlyReview}
            />
          )}
          {activeTab === "reviews" && (
            <HealthReviewsView
              mode="reviews"
              workoutDoneDays={state.workoutDoneDays}
              sevenDayDone={state.sevenDayDone}
              thirtyDayDone={state.thirtyDayDone}
              weeklyReviewDone={state.weeklyReviewDone}
              monthlyReviewDone={state.monthlyReviewDone}
              onToggleWorkout={toggleWorkoutDay}
              onToggleSevenDay={toggleSevenDay}
              onToggleThirtyDay={toggleThirtyDay}
              onToggleWeeklyReview={toggleWeeklyReview}
              onToggleMonthlyReview={toggleMonthlyReview}
            />
          )}
        </main>
      </div>
    </div>
  );
}
