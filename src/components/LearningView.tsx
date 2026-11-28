"use client";

import { Lock, Unlock, BookOpen, CheckSquare, Square, Laptop } from "lucide-react";
import { LearningMilestone, SEQUENTIAL_SKILLS } from "@/lib/ppos-data";
import { PPOSState } from "@/lib/use-ppos-store";

interface LearningViewProps {
  milestones: LearningMilestone[];
  englishChecklist: PPOSState["englishChecklist"];
  onUpdateMilestone: (id: string, patch: Partial<LearningMilestone>) => void;
  onToggleEnglish: (key: keyof PPOSState["englishChecklist"]) => void;
}

export function LearningView({
  milestones,
  englishChecklist,
  onUpdateMilestone,
  onToggleEnglish,
}: LearningViewProps) {
  return (
    <div className="space-y-6">
      {/* Equipment Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-800/40 bg-blue-950/20 p-4">
        <div className="flex items-center gap-3">
          <Laptop className="h-5 w-5 text-blue-400" />
          <div>
            <div className="text-sm font-semibold text-white">
              Active Workstation: HP ZBook 14u G6 (i7-8665U, 32 GB RAM, SSD, Windows 11)
            </div>
            <div className="text-xs text-gray-400">
              Fully capable for Web Development now — no need to wait for a new laptop.
            </div>
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          4 hrs/day Target
        </span>
      </div>

      {/* Sequential 4-Skill Order */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <h3 className="text-base font-semibold text-white">
          Sequential Skill Order (1 Major Skill at a Time)
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {SEQUENTIAL_SKILLS.map((sk) => {
            const active = sk.status === "Active";
            return (
              <div
                key={sk.order}
                className={`rounded-xl border p-4 ${
                  active
                    ? "border-emerald-600/70 bg-emerald-950/25"
                    : "border-gray-800 bg-gray-950/60 opacity-80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-gray-400">
                    Skill #{sk.order} • {sk.priority}
                  </span>
                  {active ? (
                    <Unlock className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Lock className="h-4 w-4 text-gray-500" />
                  )}
                </div>
                <div className="mt-2 text-base font-bold text-white">{sk.name}</div>
                <div className="mt-1 text-xs text-blue-300">{sk.timeline}</div>
                <div className="mt-2 text-xs text-gray-400">{sk.gate}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Web Dev Milestones */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <h3 className="text-base font-semibold text-white">
          Phase 1: Web Development Milestones & Real Projects
        </h3>
        <div className="mt-4 space-y-3">
          {milestones.map((m) => (
            <div
              key={m.id}
              className="flex flex-col justify-between gap-3 rounded-lg border border-gray-800 bg-gray-950/60 p-4 md:flex-row md:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-gray-800 px-2 py-0.5 text-xs font-medium text-blue-300">
                    {m.stage}
                  </span>
                  <span className="text-sm font-semibold text-white">{m.title}</span>
                </div>
                <div className="mt-1 text-xs text-gray-400">
                  Deliverable: <span className="text-gray-200">{m.deliverable}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span>Hours:</span>
                  <input
                    type="number"
                    min={0}
                    value={m.loggedHours}
                    onChange={(e) =>
                      onUpdateMilestone(m.id, { loggedHours: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="w-16 rounded border border-gray-700 bg-gray-900 px-2 py-1 text-center text-white"
                  />
                  <span>/ {m.targetHours}h</span>
                </div>

                <select
                  value={m.status}
                  onChange={(e) =>
                    onUpdateMilestone(m.id, {
                      status: e.target.value as LearningMilestone["status"],
                    })
                  }
                  className="rounded-lg border border-gray-700 bg-gray-900 px-2.5 py-1 text-xs font-medium text-white"
                >
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily English Integration */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-amber-400" />
          <h3 className="text-base font-semibold text-white">
            Daily English Integration (25 min/day — Zero Interference)
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            {
              key: "readAloud" as const,
              title: "10 min: Read Docs Out Loud",
              desc: "Read MDN / freeCodeCamp Web Dev docs aloud for reading + speaking.",
            },
            {
              key: "listen" as const,
              title: "10 min: Listen on Walk",
              desc: "Clear English tech/news audio at 0.9x–1.0x speed.",
            },
            {
              key: "write5" as const,
              title: "5 min: Daily Summary",
              desc: "Write 5–8 English sentences summarizing what you coded today.",
            },
          ].map((item) => {
            const done = englishChecklist[item.key];
            return (
              <button
                key={item.key}
                onClick={() => onToggleEnglish(item.key)}
                className={`flex items-start gap-3 rounded-lg border p-3 text-left transition ${
                  done
                    ? "border-amber-600/60 bg-amber-950/20"
                    : "border-gray-800 bg-gray-950/60"
                }`}
              >
                {done ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-gray-500" />
                )}
                <div>
                  <div className="text-sm font-semibold text-white">{item.title}</div>
                  <div className="mt-0.5 text-xs text-gray-400">{item.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
