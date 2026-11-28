"use client";

import { useState } from "react";
import { Clock, Smartphone, MonitorCheck } from "lucide-react";
import { WORKDAY_SCHEDULE, PHONE_RULES } from "@/lib/ppos-data";
import { PomodoroTimer } from "./PomodoroTimer";

interface SchedulePhoneViewProps {
  pomodorosToday: number;
  onCompletePomodoro: (category: "Web Dev" | "Work" | "English") => void;
}

export function SchedulePhoneView({
  pomodorosToday,
  onCompletePomodoro,
}: SchedulePhoneViewProps) {
  const [sleepOption, setSleepOption] = useState<"A" | "B">("A");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PomodoroTimer
          pomodorosToday={pomodorosToday}
          onCompletePomodoro={onCompletePomodoro}
        />

        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center gap-2">
            <MonitorCheck className="h-5 w-5 text-blue-400" />
            <h3 className="text-base font-semibold text-white">
              Office Downtime Protocol (9:00 AM – 4:10 PM)
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/70">
              <span className="font-semibold text-emerald-400">Job First:</span> 9:00–11:00 AM is 100% company expense tracking, Excel analysis & reports.
            </li>
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/70">
              <span className="font-semibold text-blue-400">Separate Browser Profile:</span> Use a dedicated Study Profile (MDN, VS Code, GitHub) — no YouTube feed or social tabs.
            </li>
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/70">
              <span className="font-semibold text-purple-400">3 Hours at Office:</span> 3 Pomodoros (11:00–12:30) + 4 Pomodoros (1:30–3:30) = ~3 hrs Web Dev before going home.
            </li>
            <li className="rounded-lg bg-gray-950/60 p-2.5 border border-gray-800/70">
              <span className="font-semibold text-amber-400">Instant Pause:</span> If work/colleague needs you, pause Pomodoro immediately and handle work cleanly.
            </li>
          </ul>
        </div>
      </div>

      {/* Time-Blocked Schedule */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-emerald-400" />
            <h3 className="text-base font-semibold text-white">
              Mon–Sat Time-Blocked Schedule (7h Sleep + 4h Learning)
            </h3>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-gray-950 p-1 border border-gray-800 text-xs">
            <button
              onClick={() => setSleepOption("A")}
              className={`rounded-md px-3 py-1 font-medium ${
                sleepOption === "A" ? "bg-blue-600 text-white" : "text-gray-400"
              }`}
            >
              Option A: 9:45 PM Sleep
            </button>
            <button
              onClick={() => setSleepOption("B")}
              className={`rounded-md px-3 py-1 font-medium ${
                sleepOption === "B" ? "bg-blue-600 text-white" : "text-gray-400"
              }`}
            >
              Option B: Split-Sleep Transition
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xs uppercase text-gray-400">
                <th className="py-2.5 pr-4">Time</th>
                <th className="py-2.5 pr-4">Pillar</th>
                <th className="py-2.5 pr-4">Activity</th>
                <th className="py-2.5">Phone Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/70">
              {WORKDAY_SCHEDULE.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-800/30">
                  <td className="py-2.5 pr-4 font-medium text-white whitespace-nowrap">
                    {sleepOption === "A" ? row.time : row.timeOptionB}
                  </td>
                  <td className="py-2.5 pr-4">
                    <span className="rounded-md bg-gray-800 px-2 py-0.5 text-xs font-medium text-blue-300">
                      {row.pillar}
                    </span>
                  </td>
                  <td className="py-2.5 pr-4 text-gray-300">{row.activity}</td>
                  <td className="py-2.5 text-xs text-amber-300">{row.phoneRule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Strict Phone Rules */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-rose-400" />
          <h3 className="text-base font-semibold text-white">
            Strict Phone-Control Rules (Target: 6–7 hrs → ≤ 90 min/day)
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {PHONE_RULES.map((item) => (
            <div
              key={item.context}
              className="rounded-lg border border-gray-800 bg-gray-950/60 p-3"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-rose-300">
                {item.context}
              </div>
              <div className="mt-1 text-sm text-gray-200">{item.rule}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
