"use client";

import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, CheckCircle2, Timer } from "lucide-react";

interface PomodoroTimerProps {
  pomodorosToday: number;
  onCompletePomodoro: (category: "Web Dev" | "Work" | "English") => void;
}

export function PomodoroTimer({ pomodorosToday, onCompletePomodoro }: PomodoroTimerProps) {
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [category, setCategory] = useState<"Web Dev" | "Work" | "English">("Web Dev");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === "focus") {
            onCompletePomodoro(category);
            setMode("break");
            return 5 * 60;
          } else {
            setMode("focus");
            return 25 * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, category, onCompletePomodoro]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const switchMode = (next: "focus" | "break") => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(next === "focus" ? 25 * 60 : 5 * 60);
  };

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Timer className="h-5 w-5 text-emerald-400" />
          <h3 className="text-base font-semibold text-white">Phone-Free Pomodoro Engine</h3>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
          Today: {pomodorosToday} / 8–10 Pomodoros
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {(["Web Dev", "Work", "English"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              category === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
        <div className="ml-auto flex gap-1.5">
          <button
            onClick={() => switchMode("focus")}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              mode === "focus" ? "bg-emerald-600 text-white" : "bg-gray-800 text-gray-400"
            }`}
          >
            25m Focus
          </button>
          <button
            onClick={() => switchMode("break")}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              mode === "break" ? "bg-amber-600 text-white" : "bg-gray-800 text-gray-400"
            }`}
          >
            5m Break
          </button>
        </div>
      </div>

      <div className="my-5 flex flex-col items-center justify-center rounded-xl bg-gray-950/70 py-6 border border-gray-800/80">
        <span className="text-xs uppercase tracking-widest text-gray-400">
          {mode === "focus" ? `${category} Sprint — Phone In Bag` : "Stand, Water & Stretch (No Phone)"}
        </span>
        <div className="mt-1 font-mono text-5xl font-bold tracking-tight text-white">
          {mins}:{secs}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setRunning((r) => !r)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 transition"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {running ? "Pause" : "Start Sprint"}
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setSecondsLeft(mode === "focus" ? 25 * 60 : 5 * 60);
          }}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:bg-gray-700"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
        <button
          onClick={() => onCompletePomodoro(category)}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-700/60 bg-blue-600/20 px-3 py-2 text-sm font-medium text-blue-300 hover:bg-blue-600/30"
        >
          <CheckCircle2 className="h-4 w-4" />
          +1 Log
        </button>
      </div>
    </div>
  );
}
