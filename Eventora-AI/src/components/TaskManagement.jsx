import React, { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2 } from 'lucide-react';

export default function TaskManagement({
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}) {
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({
    title: '',
    category: 'Venue',
    assignee: 'Event Lead',
    priority: 'Medium',
    due: 'Upcoming',
  });

  const completed = tasks.filter((t) => t.completed).length;
  const pct = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  const filtered = tasks.filter((t) => {
    if (filter === 'Done') return t.completed;
    if (filter === 'Pending') return !t.completed;
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAddTask({
      id: `t-${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      assignee: form.assignee.trim() || 'Event Team',
      priority: form.priority,
      due: form.due.trim() || 'Upcoming',
      completed: false,
    });
    setForm({
      title: '',
      category: 'Venue',
      assignee: 'Event Lead',
      priority: 'Medium',
      due: 'Upcoming',
    });
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display font-bold text-lg text-[#321B3A]">
              Task Progress
            </h2>
            <p className="text-xs text-[#321B3A]/65 tabular-nums">
              {completed} of {tasks.length} tasks completed
            </p>
          </div>
          <span className="font-display font-extrabold text-2xl text-[#321B3A] tabular-nums">
            {pct}%
          </span>
        </div>

        <div className="w-full h-3 rounded-full bg-[#E8E9ED] overflow-hidden">
          <div
            className="h-full bg-[#F4B942] rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3"
      >
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Add a new task (e.g., Confirm photographer call time) *"
          className="md:col-span-5 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="md:col-span-2 px-3 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-xs font-semibold"
        >
          <option value="Venue">Venue</option>
          <option value="Catering">Catering</option>
          <option value="Decor">Decor</option>
          <option value="Guests">Guests</option>
          <option value="AV & Sound">AV & Sound</option>
          <option value="Transport">Transport</option>
        </select>
        <input
          type="text"
          value={form.assignee}
          onChange={(e) => setForm({ ...form, assignee: e.target.value })}
          placeholder="Assignee"
          className="md:col-span-2 px-3 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="md:col-span-1 px-2 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-xs font-semibold"
        >
          <option value="High">High</option>
          <option value="Medium">Med</option>
          <option value="Low">Low</option>
        </select>
        <button
          type="submit"
          className="md:col-span-2 py-2.5 px-4 rounded-xl bg-[#321B3A] text-white text-xs font-bold hover:bg-[#321B3A]/90 inline-flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-[#F4B942]" />
          <span>Add Task</span>
        </button>
      </form>

      {/* Filter & Task List */}
      <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm space-y-4">
        <div className="flex gap-2">
          {['All', 'Pending', 'Done'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                filter === tab
                  ? 'bg-[#321B3A] text-white'
                  : 'bg-[#E8E9ED] text-[#321B3A] hover:bg-[#F4B942]/35'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map((task) => (
            <div
              key={task.id}
              className="p-4 rounded-xl bg-[#E8E9ED]/45 border border-[#321B3A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <button
                onClick={() => onToggleTask(task.id)}
                className="flex items-start sm:items-center gap-3 text-left flex-1"
              >
                {task.completed ? (
                  <CheckSquare className="w-5 h-5 text-[#321B3A] shrink-0 mt-0.5 sm:mt-0" />
                ) : (
                  <Square className="w-5 h-5 text-[#321B3A]/55 shrink-0 mt-0.5 sm:mt-0" />
                )}
                <div>
                  <p
                    className={`text-sm font-bold ${
                      task.completed
                        ? 'line-through text-[#321B3A]/50'
                        : 'text-[#321B3A]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-[#321B3A]/65">
                    {task.category} • {task.assignee} • {task.due}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                    task.priority === 'High'
                      ? 'bg-[#321B3A] text-[#F4B942]'
                      : task.priority === 'Medium'
                      ? 'bg-[#F4B942]/35 text-[#321B3A]'
                      : 'bg-white text-[#321B3A]/75'
                  }`}
                >
                  {task.priority}
                </span>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="p-1.5 rounded-lg text-[#321B3A]/55 hover:text-[#321B3A] hover:bg-white"
                  title="Delete task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
