"use client";

import { useEffect, useState } from "react";
import {
  BUDGET_CATEGORIES,
  DailyLogEntry,
  DEFAULT_MILESTONES,
  ExpenseEntry,
  GoalSavings,
  LearningMilestone,
} from "./ppos-data";

export interface BudgetCategoryItem {
  id: string;
  name: string;
  budget: number;
  note: string;
  isDefault?: boolean;
}

export interface PPOSState {
  theme: "dark" | "light";
  logs: Record<string, DailyLogEntry>;
  expenses: ExpenseEntry[];
  budgetCategories: BudgetCategoryItem[];
  milestones: LearningMilestone[];
  goalSavings: GoalSavings;
  sevenDayDone: Record<string, boolean>;
  thirtyDayDone: Record<string, boolean>;
  weeklyReviewDone: Record<string, boolean>;
  monthlyReviewDone: Record<string, boolean>;
  englishChecklist: { readAloud: boolean; listen: boolean; write5: boolean };
  workoutDoneDays: Record<string, boolean>;
}

const STORAGE_KEY = "self_development_ppos_v1";

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function createEmptyDay(date: string): DailyLogEntry {
  return {
    date,
    mode: "Ideal",
    top3: [
      { text: "Finish daily company expense tracking & Excel work", done: false },
      { text: "Complete 6 Pomodoros of Web Development", done: false },
      { text: "50-min gym session + log all expenses", done: false },
    ],
    habits: {
      fajrWake: false,
      gymMove: false,
      workFirst: false,
      studyEnglish: false,
      phoneUnder90: false,
      logSleep: false,
    },
    pomodoros: 0,
    webDevHours: 0,
    englishMinutes: 0,
    phoneMinutes: 0,
  };
}

const DEFAULT_BUDGET_CATEGORIES: BudgetCategoryItem[] = BUDGET_CATEGORIES.map((b, i) => ({
  id: `cat-${i}`,
  name: b.name,
  budget: b.budget,
  note: b.note,
  isDefault: true,
}));

const DEFAULT_STATE: PPOSState = {
  theme: "dark",
  logs: {},
  expenses: [],
  budgetCategories: DEFAULT_BUDGET_CATEGORIES,
  milestones: DEFAULT_MILESTONES,
  goalSavings: {
    businessCapital: 0,
    marriageSavings: 0,
    newLaptop: 0,
    emergencyBuffer: 25000,
  },
  sevenDayDone: {},
  thirtyDayDone: {},
  weeklyReviewDone: {},
  monthlyReviewDone: {},
  englishChecklist: { readAloud: false, listen: false, write5: false },
  workoutDoneDays: {},
};

export function usePPOSStore() {
  const [state, setState] = useState<PPOSState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PPOSState>;
        setState({
          ...DEFAULT_STATE,
          ...parsed,
          budgetCategories:
            parsed.budgetCategories && parsed.budgetCategories.length > 0
              ? parsed.budgetCategories
              : DEFAULT_BUDGET_CATEGORIES,
        });
      }
    } catch {
      // Fallback to default state
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle("light", state.theme === "light");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const today = getTodayISO();
  const todayLog = state.logs[today] ?? createEmptyDay(today);

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  };

  const updateTodayLog = (updater: (prev: DailyLogEntry) => DailyLogEntry) => {
    setState((prev) => {
      const current = prev.logs[today] ?? createEmptyDay(today);
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [today]: updater(current),
        },
      };
    });
  };

  const addExpense = (entry: Omit<ExpenseEntry, "id">) => {
    setState((prev) => ({
      ...prev,
      expenses: [{ ...entry, id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }, ...prev.expenses],
    }));
  };

  const deleteExpense = (id: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  const addBudgetCategory = (name: string, budget: number, note: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setState((prev) => {
      if (prev.budgetCategories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        budgetCategories: [
          ...prev.budgetCategories,
          {
            id: `cat-${Date.now()}`,
            name: trimmed,
            budget: Math.max(0, budget),
            note: note.trim() || "Custom category",
            isDefault: false,
          },
        ],
      };
    });
  };

  const updateBudgetCategoryAmount = (id: string, budget: number) => {
    setState((prev) => ({
      ...prev,
      budgetCategories: prev.budgetCategories.map((c) =>
        c.id === id ? { ...c, budget: Math.max(0, budget) } : c
      ),
    }));
  };

  const deleteBudgetCategory = (id: string) => {
    setState((prev) => ({
      ...prev,
      budgetCategories: prev.budgetCategories.filter((c) => c.id !== id || c.isDefault),
    }));
  };

  const updateMilestone = (id: string, patch: Partial<LearningMilestone>) => {
    setState((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const addGoalDeposit = (key: keyof GoalSavings, amount: number) => {
    setState((prev) => ({
      ...prev,
      goalSavings: {
        ...prev.goalSavings,
        [key]: Math.max(0, prev.goalSavings[key] + amount),
      },
    }));
  };

  const toggleSevenDay = (id: string) => {
    setState((prev) => ({
      ...prev,
      sevenDayDone: { ...prev.sevenDayDone, [id]: !prev.sevenDayDone[id] },
    }));
  };

  const toggleThirtyDay = (id: string) => {
    setState((prev) => ({
      ...prev,
      thirtyDayDone: { ...prev.thirtyDayDone, [id]: !prev.thirtyDayDone[id] },
    }));
  };

  const toggleWeeklyReview = (id: string) => {
    setState((prev) => ({
      ...prev,
      weeklyReviewDone: { ...prev.weeklyReviewDone, [id]: !prev.weeklyReviewDone[id] },
    }));
  };

  const toggleMonthlyReview = (id: string) => {
    setState((prev) => ({
      ...prev,
      monthlyReviewDone: { ...prev.monthlyReviewDone, [id]: !prev.monthlyReviewDone[id] },
    }));
  };

  const toggleWorkoutDay = (day: string) => {
    setState((prev) => ({
      ...prev,
      workoutDoneDays: { ...prev.workoutDoneDays, [day]: !prev.workoutDoneDays[day] },
    }));
  };

  const toggleEnglishItem = (key: keyof PPOSState["englishChecklist"]) => {
    setState((prev) => ({
      ...prev,
      englishChecklist: { ...prev.englishChecklist, [key]: !prev.englishChecklist[key] },
    }));
  };

  const importState = (rawJson: string) => {
    const parsed = JSON.parse(rawJson) as Partial<PPOSState>;
    setState({
      ...DEFAULT_STATE,
      ...parsed,
      budgetCategories:
        parsed.budgetCategories && parsed.budgetCategories.length > 0
          ? parsed.budgetCategories
          : DEFAULT_BUDGET_CATEGORIES,
    });
  };

  return {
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
  };
}
