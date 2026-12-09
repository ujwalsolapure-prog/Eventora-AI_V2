import React, { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Sparkles, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { BUDGET_CATEGORIES, formatINR } from '../data/sampleData.js';

export default function BudgetPlanner({
  activeEvent,
  budgetAllocations,
  onUpdateTotalBudget,
  onUpdateCategory,
  onAutoDistribute,
  onResetBudget,
}) {
  const totalBudget = Number(activeEvent?.totalBudget) || 0;

  const allocatedBudget = useMemo(
    () =>
      Object.values(budgetAllocations).reduce(
        (sum, val) => sum + (Number(val) || 0),
        0
      ),
    [budgetAllocations]
  );

  const remainingBudget = totalBudget - allocatedBudget;
  const isOverBudget = totalBudget > 0 && allocatedBudget > totalBudget;

  const chartData = useMemo(() => {
    const items = BUDGET_CATEGORIES.map((cat) => ({
      name: cat.label,
      value: Number(budgetAllocations[cat.key]) || 0,
      color: cat.color,
    })).filter((d) => d.value > 0);

    if (remainingBudget > 0) {
      items.push({
        name: 'Unallocated',
        value: remainingBudget,
        color: '#E8E9ED',
      });
    }
    return items;
  }, [budgetAllocations, remainingBudget]);

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="max-w-sm w-full">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
            Total Event Budget (INR)
          </label>
          <input
            type="number"
            min="0"
            step="1000"
            value={totalBudget || ''}
            onChange={(e) => onUpdateTotalBudget(e.target.value)}
            placeholder="Enter total budget in INR..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#321B3A]/20 bg-[#E8E9ED]/40 text-sm font-extrabold text-[#321B3A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={onAutoDistribute}
            disabled={totalBudget <= 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#321B3A] text-white text-xs sm:text-sm font-bold hover:bg-[#321B3A]/90 disabled:opacity-45 transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#F4B942]" />
            <span>Smart Split Budget</span>
          </button>
          <button
            onClick={onResetBudget}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E8E9ED] text-[#321B3A] text-xs sm:text-sm font-bold hover:bg-[#F4B942]/35 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Zero Out</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#321B3A] text-white rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#E8E9ED]/75">
            Total Budget
          </span>
          <p className="font-display font-extrabold text-2xl sm:text-3xl mt-1.5 text-[#F4B942] tabular-nums">
            {formatINR(totalBudget)}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#321B3A]/65">
            Allocated
          </span>
          <p className="font-display font-extrabold text-2xl sm:text-3xl mt-1.5 text-[#321B3A] tabular-nums">
            {formatINR(allocatedBudget)}
          </p>
        </div>

        <div
          className={`rounded-2xl p-5 border shadow-sm ${
            isOverBudget
              ? 'bg-[#F4B942]/30 border-[#F4B942] text-[#321B3A]'
              : 'bg-white border-[#321B3A]/10 text-[#321B3A]'
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
            {isOverBudget ? 'Over Budget By' : 'Remaining'}
          </span>
          <p className="font-display font-extrabold text-2xl sm:text-3xl mt-1.5 tabular-nums">
            {formatINR(Math.abs(remainingBudget))}
          </p>
        </div>
      </div>

      {/* Validation Status */}
      {totalBudget > 0 && (
        <div
          className={`rounded-2xl p-4 border flex items-center gap-3 text-sm font-medium ${
            isOverBudget
              ? 'bg-[#F4B942]/20 border-[#F4B942] text-[#321B3A]'
              : 'bg-white border-[#321B3A]/10 text-[#321B3A]'
          }`}
        >
          {isOverBudget ? (
            <>
              <AlertTriangle className="w-5 h-5 text-[#321B3A] shrink-0" />
              <span>
                Allocations exceed your total budget by{' '}
                <strong>{formatINR(Math.abs(remainingBudget))}</strong>. Adjust category values below.
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5 text-[#F4B942] shrink-0" />
              <span>
                Budget is balanced within <strong>{formatINR(totalBudget)}</strong> with{' '}
                <strong>{formatINR(remainingBudget)}</strong> left unallocated.
              </span>
            </>
          )}
        </div>
      )}

      {/* Chart + Category Inputs */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-5 bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm">
          <h3 className="font-display font-bold text-lg text-[#321B3A] mb-1">
            Expense Breakdown
          </h3>
          <p className="text-xs text-[#321B3A]/65 mb-4">
            Interactive donut visualization in INR
          </p>

          <div className="w-full h-80">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={2}
                  >
                    {chartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => formatINR(val)}
                    contentStyle={{
                      borderRadius: '12px',
                      borderColor: '#E8E9ED',
                      fontSize: '12px',
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '11px' }}
                    formatter={(value) => (
                      <span className="text-[#321B3A] font-semibold">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center rounded-xl bg-[#E8E9ED]/50 text-xs text-[#321B3A]/70 text-center p-6">
                Enter your Total Budget and allocate categories to view the chart.
              </div>
            )}
          </div>
        </div>

        <div className="xl:col-span-7 bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm space-y-3">
          <h3 className="font-display font-bold text-lg text-[#321B3A] mb-2">
            Category Allocations
          </h3>

          {BUDGET_CATEGORIES.map((cat) => {
            const val = Number(budgetAllocations[cat.key]) || 0;
            const pct = totalBudget > 0 ? ((val / totalBudget) * 100).toFixed(1) : '0.0';
            return (
              <div
                key={cat.key}
                className="p-3.5 rounded-xl bg-[#E8E9ED]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <div>
                    <p className="text-sm font-bold text-[#321B3A]">{cat.label}</p>
                    <p className="text-[11px] text-[#321B3A]/65 tabular-nums">
                      {pct}% of total budget
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#321B3A]/65">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={val || ''}
                    placeholder="0"
                    onChange={(e) => onUpdateCategory(cat.key, e.target.value)}
                    className="w-36 px-3 py-1.5 rounded-lg border border-[#321B3A]/15 bg-white text-sm font-bold text-right tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
