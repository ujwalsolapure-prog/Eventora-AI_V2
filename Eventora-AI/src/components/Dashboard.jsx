import React from 'react';
import {
  Wallet,
  Users,
  Building2,
  Briefcase,
  CheckSquare,
  Bot,
  PlusCircle,
  ArrowRight,
  Calendar,
  MapPin,
} from 'lucide-react';
import { formatDate, formatINR } from '../data/sampleData.js';

export default function Dashboard({
  activeEvent,
  allocatedBudget,
  guests,
  venues,
  vendors,
  tasks,
  onNavigate,
}) {
  const totalBudget = Number(activeEvent?.totalBudget) || 0;
  const remainingBudget = totalBudget - allocatedBudget;
  const confirmedGuests = guests.filter((g) => g.rsvp === 'Confirmed').length;
  const selectedVenue = venues.find((v) => v.selected);
  const bookedVendors = vendors.filter((v) => v.status === 'Booked').length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const taskPct = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="bg-[#321B3A] text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#F4B942]/15 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#F4B942] text-xs font-bold">
              Active Event Blueprint
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              {activeEvent?.name || 'Welcome to Eventora AI'}
            </h2>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#E8E9ED]/85">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#F4B942]" />
                {formatDate(activeEvent?.date)} ({activeEvent?.startTime} – {activeEvent?.endTime})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#F4B942]" />
                {activeEvent?.location || 'Location TBD'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onNavigate('create-event')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4B942] text-[#321B3A] text-sm font-bold hover:brightness-105 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create / Edit Event</span>
            </button>
            <button
              onClick={() => onNavigate('ai-assistant')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/15 transition-all"
            >
              <Bot className="w-4 h-4 text-[#F4B942]" />
              <span>Ask Eventora AI</span>
            </button>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          onClick={() => onNavigate('budget')}
          className="text-left bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm hover:border-[#F4B942] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#321B3A]/65">
              Total Budget
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#E8E9ED] text-[#321B3A] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] tabular-nums">
            {formatINR(totalBudget)}
          </p>
          <p className="text-xs text-[#321B3A]/70 mt-1 tabular-nums">
            {remainingBudget >= 0
              ? `${formatINR(remainingBudget)} remaining`
              : `Over by ${formatINR(Math.abs(remainingBudget))}`}
          </p>
        </button>

        <button
          onClick={() => onNavigate('guests')}
          className="text-left bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm hover:border-[#F4B942] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#321B3A]/65">
              Guest RSVPs
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#E8E9ED] text-[#321B3A] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] tabular-nums">
            {confirmedGuests} / {guests.length}
          </p>
          <p className="text-xs text-[#321B3A]/70 mt-1">
            Target capacity: {activeEvent?.guestCount || 0} guests
          </p>
        </button>

        <button
          onClick={() => onNavigate('vendors')}
          className="text-left bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm hover:border-[#F4B942] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#321B3A]/65">
              Vendors Booked
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#E8E9ED] text-[#321B3A] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] tabular-nums">
            {bookedVendors} / {vendors.length}
          </p>
          <p className="text-xs text-[#321B3A]/70 mt-1">
            Catering, decor, AV & logistics
          </p>
        </button>

        <button
          onClick={() => onNavigate('tasks')}
          className="text-left bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm hover:border-[#F4B942] transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#321B3A]/65">
              Task Readiness
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#E8E9ED] text-[#321B3A] flex items-center justify-center">
              <CheckSquare className="w-4 h-4" />
            </div>
          </div>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] tabular-nums">
            {taskPct}%
          </p>
          <p className="text-xs text-[#321B3A]/70 mt-1 tabular-nums">
            {completedTasks} of {tasks.length} tasks done
          </p>
        </button>
      </section>

      {/* Two-Column Overview: Selected Venue + Priority Tasks */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#321B3A]" />
                <h3 className="font-display font-bold text-lg text-[#321B3A]">
                  Selected Venue
                </h3>
              </div>
              <button
                onClick={() => onNavigate('venues')}
                className="text-xs font-bold text-[#321B3A] hover:underline inline-flex items-center gap-1"
              >
                <span>Manage Venues</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F4B942]" />
              </button>
            </div>

            {selectedVenue ? (
              <div className="p-4 rounded-xl bg-[#E8E9ED]/60 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display font-bold text-base text-[#321B3A]">
                    {selectedVenue.name}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F4B942] text-[#321B3A] text-xs font-bold">
                    Selected
                  </span>
                </div>
                <p className="text-xs text-[#321B3A]/75">
                  {selectedVenue.city} • Capacity: {selectedVenue.capacity} guests •{' '}
                  <span className="font-bold tabular-nums">{formatINR(selectedVenue.price)}</span>
                </p>
                <p className="text-xs text-[#321B3A]/70">{selectedVenue.amenities}</p>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-[#E8E9ED]/50 text-center text-sm text-[#321B3A]/70">
                No venue selected yet. Visit Venue Management to pick one.
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[#E8E9ED] flex items-center justify-between text-xs text-[#321B3A]/75">
            <span>Event Notes:</span>
            <span className="font-medium truncate max-w-xs">
              {activeEvent?.notes || 'No extra notes added'}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-[#321B3A]" />
              <h3 className="font-display font-bold text-lg text-[#321B3A]">
                Upcoming Tasks
              </h3>
            </div>
            <button
              onClick={() => onNavigate('tasks')}
              className="text-xs font-bold text-[#321B3A] hover:underline inline-flex items-center gap-1"
            >
              <span>All Tasks</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F4B942]" />
            </button>
          </div>

          <div className="space-y-2.5">
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                className="p-3 rounded-xl bg-[#E8E9ED]/50 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold truncate ${
                      task.completed ? 'line-through text-[#321B3A]/50' : 'text-[#321B3A]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-[11px] text-[#321B3A]/65">
                    {task.assignee} • {task.due}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                    task.completed
                      ? 'bg-[#321B3A] text-[#F4B942]'
                      : 'bg-[#F4B942]/30 text-[#321B3A]'
                  }`}
                >
                  {task.completed ? 'Done' : task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
