"use client";

import { useState } from "react";
import { Wallet, PlusCircle, Trash2, ShieldCheck, Download, FolderPlus } from "lucide-react";
import { ExpenseEntry, FINANCIAL_PROFILE } from "@/lib/ppos-data";
import { PPOSState } from "@/lib/use-ppos-store";

interface FinanceViewProps {
  state: PPOSState;
  today: string;
  onAddExpense: (entry: Omit<ExpenseEntry, "id">) => void;
  onDeleteExpense: (id: string) => void;
  onAddBudgetCategory: (name: string, budget: number, note: string) => void;
  onUpdateBudgetCategory: (id: string, budget: number) => void;
  onDeleteBudgetCategory: (id: string) => void;
  onAddGoalDeposit: (key: keyof PPOSState["goalSavings"], amount: number) => void;
}

export function FinanceView({
  state,
  today,
  onAddExpense,
  onDeleteExpense,
  onAddBudgetCategory,
  onUpdateBudgetCategory,
  onDeleteBudgetCategory,
  onAddGoalDeposit,
}: FinanceViewProps) {
  const categories = state.budgetCategories;
  const [cat, setCat] = useState<string>(categories[0]?.name ?? "Food");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [expDate, setExpDate] = useState(today);
  const [method, setMethod] = useState<ExpenseEntry["method"]>("M-Pesa");
  const [necessary, setNecessary] = useState(true);

  const [newCatName, setNewCatName] = useState("");
  const [newCatBudget, setNewCatBudget] = useState("");
  const [newCatNote, setNewCatNote] = useState("");

  const [customDeposits, setCustomDeposits] = useState<Record<string, string>>({});

  const totalBudget = categories.reduce((s, b) => s + b.budget, 0);
  const totalSpent = state.expenses.reduce((s, e) => s + e.amount, 0);
  const maxSavings = FINANCIAL_PROFILE.totalIncome - totalBudget;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || num <= 0) return;
    onAddExpense({
      date: expDate || today,
      category: cat,
      description: desc.trim() || cat,
      amount: num,
      method,
      necessary,
    });
    setDesc("");
    setAmount("");
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    onAddBudgetCategory(newCatName.trim(), Number(newCatBudget) || 0, newCatNote.trim());
    setCat(newCatName.trim());
    setNewCatName("");
    setNewCatBudget("");
    setNewCatNote("");
  };

  const exportExpensesCSV = () => {
    const header = "Date,Category,Description,Amount (KSh),Method,Necessary\n";
    const rows = state.expenses
      .map(
        (e) =>
          `${e.date},"${e.category.replace(/"/g, '""')}","${e.description.replace(/"/g, '""')}",${e.amount},${e.method},${e.necessary ? "Yes" : "No"}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Cash Flow Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-4">
          <div className="text-xs text-gray-400">Total Monthly Income</div>
          <div className="mt-1 text-2xl font-bold text-white">54,000 KSh</div>
          <div className="mt-1 text-xs text-gray-400">30k Salary + 24k Service</div>
        </div>
        <div className="rounded-xl border border-emerald-800/50 bg-emerald-950/20 p-4">
          <div className="flex items-center gap-1.5 text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4" /> Locked Service Income
          </div>
          <div className="mt-1 text-2xl font-bold text-emerald-400">24,000 KSh</div>
          <div className="mt-1 text-xs text-gray-400">100% protected for Goals</div>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-4">
          <div className="text-xs text-gray-400">Monthly Expense Budget</div>
          <div className="mt-1 text-2xl font-bold text-white">{totalBudget.toLocaleString()} KSh</div>
          <div className="mt-1 text-xs text-gray-400">
            Spent: {totalSpent.toLocaleString()} KSh • Left:{" "}
            <span className={totalBudget - totalSpent >= 0 ? "text-emerald-400" : "text-rose-400"}>
              {(totalBudget - totalSpent).toLocaleString()} KSh
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-4">
          <div className="text-xs text-gray-400">Max Monthly Savings</div>
          <div className="mt-1 text-2xl font-bold text-blue-400">{maxSavings.toLocaleString()} KSh</div>
          <div className="mt-1 text-xs text-gray-400">Debt: 0 KSh • Rent: 0 KSh</div>
        </div>
      </div>

      {/* 3 Financial Goals + Realistic Timeline */}
      <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-blue-400" />
            <h3 className="text-base font-semibold text-white">
              Financial Goals & Savings Vault (560,000 KSh Total)
            </h3>
          </div>
          <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300">
            Emergency Buffer: {state.goalSavings.emergencyBuffer.toLocaleString()} KSh (Kept Safe)
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FINANCIAL_PROFILE.goals.map((g) => {
            const saved = state.goalSavings[g.key];
            const pct = Math.min(100, Math.round((saved / g.target) * 100));
            const customVal = customDeposits[g.key] ?? "";
            return (
              <div
                key={g.key}
                className="rounded-xl border border-gray-800 bg-gray-950/70 p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Priority #{g.priority}</span>
                    <span>Orig: {g.originalDeadline}</span>
                  </div>
                  <div className="mt-1 text-base font-bold text-white">{g.name}</div>
                  <div className="mt-1 text-sm text-gray-300">
                    {saved.toLocaleString()} / {g.target.toLocaleString()} KSh ({pct}%)
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800">
                    <div
                      className="h-full bg-emerald-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-amber-300">
                    Realistic: {g.realisticDate}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onAddGoalDeposit(g.key, 5000)}
                      className="flex-1 rounded-lg bg-emerald-600/20 border border-emerald-700/50 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-600/30"
                    >
                      +5,000
                    </button>
                    <button
                      onClick={() => onAddGoalDeposit(g.key, 24000)}
                      className="flex-1 rounded-lg bg-blue-600/20 border border-blue-700/50 py-1.5 text-xs font-semibold text-blue-300 hover:bg-blue-600/30"
                    >
                      +24,000
                    </button>
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      placeholder="Custom KSh"
                      value={customVal}
                      onChange={(e) =>
                        setCustomDeposits((prev) => ({ ...prev, [g.key]: e.target.value }))
                      }
                      className="w-full rounded-lg border border-gray-700 bg-gray-900 px-2.5 py-1 text-xs text-white"
                    />
                    <button
                      onClick={() => {
                        const n = Number(customVal);
                        if (!n) return;
                        onAddGoalDeposit(g.key, n);
                        setCustomDeposits((prev) => ({ ...prev, [g.key]: "" }));
                      }}
                      className="rounded-lg bg-gray-800 px-3 py-1 text-xs font-semibold text-white hover:bg-gray-700"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Budget Breakdown (Editable + Add Category) & Quick Expense Logger */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">
              Monthly Budget Categories (Editable)
            </h3>
            <span className="text-xs text-gray-400">Edit budget or add new</span>
          </div>

          <div className="space-y-2.5">
            {categories.map((b) => {
              const actual = state.expenses
                .filter((e) => e.category === b.name)
                .reduce((s, e) => s + e.amount, 0);
              const left = b.budget - actual;
              return (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-800 bg-gray-950/60 px-3 py-2 text-sm"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-white truncate">{b.name}</div>
                    <div className="text-xs text-gray-400 truncate">{b.note}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-xs text-gray-300">
                        <span>{actual.toLocaleString()} /</span>
                        <input
                          type="number"
                          min={0}
                          value={b.budget}
                          onChange={(e) =>
                            onUpdateBudgetCategory(b.id, Number(e.target.value) || 0)
                          }
                          className="w-20 rounded border border-gray-700 bg-gray-900 px-1.5 py-0.5 text-right text-xs font-semibold text-white"
                        />
                        <span>KSh</span>
                      </div>
                      <div className={`text-xs ${left >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                        {left >= 0 ? `${left.toLocaleString()} left` : `${Math.abs(left).toLocaleString()} over`}
                      </div>
                    </div>
                    {!b.isDefault && (
                      <button
                        onClick={() => onDeleteBudgetCategory(b.id)}
                        title="Delete custom category"
                        className="text-gray-500 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add New Expense Category */}
          <form
            onSubmit={handleAddCategory}
            className="rounded-lg border border-dashed border-gray-700 bg-gray-950/40 p-3 space-y-2"
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
              <FolderPlus className="h-4 w-4" /> Add New Expense Category
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Category name (e.g. Medical)"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950 px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="number"
                placeholder="Budget KSh"
                value={newCatBudget}
                onChange={(e) => setNewCatBudget(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950 px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Short note"
                value={newCatNote}
                onChange={(e) => setNewCatNote(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950 px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-gray-800 py-1.5 text-xs font-semibold text-white hover:bg-gray-700"
            >
              + Add Category
            </button>
          </form>
        </div>

        {/* Add Daily Expense */}
        <div className="rounded-xl border border-gray-800 bg-gray-900/90 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Log Daily Expense (2-Min Rule)</h3>
            <button
              onClick={exportExpensesCSV}
              className="flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800 px-2.5 py-1 text-xs font-medium text-gray-200 hover:bg-gray-700"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          </div>

          <form onSubmit={handleAddExpense} className="mt-4 space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="date"
                value={expDate}
                onChange={(e) => setExpDate(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white"
              />
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white"
              >
                {categories.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as ExpenseEntry["method"])}
                className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white"
              >
                <option value="M-Pesa">M-Pesa</option>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank</option>
              </select>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Description (e.g. Lunch)"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="sm:col-span-2 rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white"
              />
              <input
                type="number"
                placeholder="Amount KSh"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={necessary}
                onChange={(e) => setNecessary(e.target.checked)}
                className="rounded border-gray-700"
              />
              Necessary expense (uncheck if impulse / optional)
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-500"
            >
              <PlusCircle className="h-4 w-4" /> Add Expense
            </button>
          </form>

          <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
            {state.expenses.length === 0 ? (
              <div className="text-center text-xs text-gray-500 py-4">
                No expenses logged yet.
              </div>
            ) : (
              state.expenses.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between rounded-lg border border-gray-800 bg-gray-950/60 px-3 py-2 text-xs"
                >
                  <div>
                    <span className="font-semibold text-white">{e.description}</span>{" "}
                    <span className="text-gray-400">
                      ({e.category} • {e.method} • {e.date})
                    </span>
                    {!e.necessary && (
                      <span className="ml-2 rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] text-rose-300">
                        Optional
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-amber-300">{e.amount.toLocaleString()} KSh</span>
                    <button
                      onClick={() => onDeleteExpense(e.id)}
                      className="text-gray-500 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
