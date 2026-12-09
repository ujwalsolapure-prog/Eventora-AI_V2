import React, { useState } from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  Wallet,
  Users,
  Building2,
  Briefcase,
  CheckSquare,
  Bot,
  Sparkles,
  Menu,
  X,
  RotateCcw,
  Calendar,
} from 'lucide-react';
import { formatDate, formatINR } from '../data/sampleData.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'create-event', label: 'Create Event', icon: PlusCircle },
  { id: 'budget', label: 'Budget Planner', icon: Wallet },
  { id: 'guests', label: 'Guest Management', icon: Users },
  { id: 'venues', label: 'Venue Management', icon: Building2 },
  { id: 'vendors', label: 'Vendor Management', icon: Briefcase },
  { id: 'tasks', label: 'Task Management', icon: CheckSquare },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Bot },
];

export default function Layout({
  activeTab,
  onSelectTab,
  activeEvent,
  events,
  onSelectEvent,
  onResetSampleData,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  const handleNav = (id) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#E8E9ED] text-[#321B3A] flex">
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#321B3A]/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#321B3A] text-white flex flex-col justify-between transition-transform duration-300 shrink-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Logo */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
            <button
              onClick={() => handleNav('dashboard')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F4B942] text-[#321B3A] flex items-center justify-center shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-extrabold text-base tracking-tight block leading-none">
                  Eventora <span className="text-[#F4B942]">AI</span>
                </span>
                <span className="text-[11px] text-[#E8E9ED]/70">
                  Smart Event Planner
                </span>
              </div>
            </button>

            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-white/75 hover:bg-white/10"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Active Event Switcher */}
          <div className="px-4 pt-4 pb-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-[#E8E9ED]/55 mb-1.5">
              Active Event
            </label>
            <select
              value={activeEvent?.id || ''}
              onChange={(e) => onSelectEvent(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
            >
              {events.map((evt) => (
                <option key={evt.id} value={evt.id} className="text-[#321B3A] bg-white">
                  {evt.name}
                </option>
              ))}
            </select>
          </div>

          {/* Navigation Items */}
          <nav className="px-3 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-14rem)]">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#F4B942] text-[#321B3A] font-bold shadow-sm'
                      : 'text-[#E8E9ED]/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[#321B3A]' : 'text-[#F4B942]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Storage Note + Reset */}
        <div className="p-4 border-t border-white/10 space-y-2.5">
          <div className="text-[11px] text-[#E8E9ED]/75 leading-relaxed">
            <span className="font-semibold text-[#F4B942]">Frontend Stage:</span>{' '}
            Changes save automatically in your browser&apos;s localStorage.
          </div>
          <button
            onClick={onResetSampleData}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-[#E8E9ED] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>Reset Sample Data</span>
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E8E9ED] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#E8E9ED] text-[#321B3A] hover:bg-[#F4B942]/30"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-lg sm:text-xl text-[#321B3A] truncate">
                {currentNav.label}
              </h1>
              <p className="text-xs text-[#321B3A]/65 truncate hidden sm:block">
                {activeEvent
                  ? `${activeEvent.name} • ${activeEvent.type}`
                  : 'Create an event to get started'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {activeEvent?.date && (
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8E9ED] text-[#321B3A] text-xs font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#321B3A]" />
                <span>{formatDate(activeEvent.date)}</span>
              </div>
            )}

            <button
              onClick={() => handleNav('budget')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4B942]/25 text-[#321B3A] text-xs font-bold tabular-nums hover:bg-[#F4B942]/45 transition-colors"
            >
              <span>Budget: {formatINR(activeEvent?.totalBudget || 0)}</span>
            </button>

            <button
              onClick={() => handleNav('create-event')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#321B3A] text-white text-xs sm:text-sm font-semibold hover:bg-[#321B3A]/90 shadow-sm transition-all"
            >
              <PlusCircle className="w-4 h-4 text-[#F4B942]" />
              <span className="hidden sm:inline">New Event</span>
            </button>
          </div>
        </header>

        {/* Active Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
