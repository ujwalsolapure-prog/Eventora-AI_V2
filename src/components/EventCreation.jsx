import React, { useState } from 'react';
import { Calendar, Clock, IndianRupee, MapPin, Users, Sparkles, Check } from 'lucide-react';
import { formatINR } from '../data/sampleData.js';

const EVENT_TYPES = [
  'Corporate Summit',
  'Wedding & Reception',
  'Tech Conference',
  'Birthday / Milestone Gala',
  'College Fest',
  'Product Launch',
  'Community Workshop',
];

export default function EventCreation({ activeEvent, onCreateEvent, onUpdateEvent }) {
  const [mode, setMode] = useState('create');
  const [form, setForm] = useState({
    name: '',
    type: 'Corporate Summit',
    date: '',
    startTime: '10:00',
    endTime: '17:00',
    location: '',
    guestCount: '',
    totalBudget: '',
    notes: '',
  });
  const [error, setError] = useState('');
  const [savedBanner, setSavedBanner] = useState('');

  const handleLoadActiveForEdit = () => {
    if (!activeEvent) return;
    setMode('edit');
    setForm({
      name: activeEvent.name || '',
      type: activeEvent.type || 'Corporate Summit',
      date: activeEvent.date || '',
      startTime: activeEvent.startTime || '10:00',
      endTime: activeEvent.endTime || '17:00',
      location: activeEvent.location || '',
      guestCount: String(activeEvent.guestCount || ''),
      totalBudget: String(activeEvent.totalBudget || ''),
      notes: activeEvent.notes || '',
    });
    setError('');
  };

  const handleSwitchToNew = () => {
    setMode('create');
    setForm({
      name: '',
      type: 'Corporate Summit',
      date: '',
      startTime: '10:00',
      endTime: '17:00',
      location: '',
      guestCount: '',
      totalBudget: '',
      notes: '',
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter an Event Name.');
      return;
    }
    if (!form.date) {
      setError('Please pick an Event Date.');
      return;
    }
    const budgetNum = Number(form.totalBudget);
    if (!budgetNum || budgetNum <= 0) {
      setError('Please enter a valid Total Budget in INR.');
      return;
    }
    const guestNum = Number(form.guestCount);
    if (!guestNum || guestNum <= 0) {
      setError('Please enter an estimated Number of Guests.');
      return;
    }

    const payload = {
      id: mode === 'edit' && activeEvent ? activeEvent.id : `evt-${Date.now()}`,
      name: form.name.trim(),
      type: form.type,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      location: form.location.trim() || 'Venue TBD',
      guestCount: guestNum,
      totalBudget: budgetNum,
      notes: form.notes.trim(),
    };

    if (mode === 'edit') {
      onUpdateEvent(payload);
      setSavedBanner(`Updated "${payload.name}" in localStorage!`);
    } else {
      onCreateEvent(payload);
      setSavedBanner(`Created "${payload.name}" and switched to it!`);
    }
    setError('');
    setTimeout(() => setSavedBanner(''), 3500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Mode Switcher */}
      <div className="bg-white rounded-2xl p-4 border border-[#321B3A]/10 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-bold text-lg text-[#321B3A]">
            {mode === 'create' ? 'Create a New Event' : `Editing: ${activeEvent?.name}`}
          </h2>
          <p className="text-xs text-[#321B3A]/65">
            All events save locally in your browser so you can switch between them anytime.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwitchToNew}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              mode === 'create'
                ? 'bg-[#321B3A] text-white'
                : 'bg-[#E8E9ED] text-[#321B3A] hover:bg-[#F4B942]/35'
            }`}
          >
            + New Event
          </button>
          {activeEvent && (
            <button
              type="button"
              onClick={handleLoadActiveForEdit}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                mode === 'edit'
                  ? 'bg-[#321B3A] text-white'
                  : 'bg-[#E8E9ED] text-[#321B3A] hover:bg-[#F4B942]/35'
              }`}
            >
              Edit Active Event
            </button>
          )}
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 sm:p-8 border border-[#321B3A]/10 shadow-sm space-y-5"
      >
        {error && (
          <div className="p-3.5 rounded-xl bg-[#F4B942]/25 border border-[#F4B942] text-xs font-bold text-[#321B3A]">
            {error}
          </div>
        )}

        {savedBanner && (
          <div className="p-3.5 rounded-xl bg-[#321B3A] text-white text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-[#F4B942]" />
            <span>{savedBanner}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              Event Name *
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Founder's Gala 2026"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              Event Type
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Event Date *
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              <Clock className="w-3.5 h-3.5" />
              Start Time
            </label>
            <input
              type="time"
              value={form.startTime}
              onChange={(e) => setForm({ ...form, startTime: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              <Clock className="w-3.5 h-3.5" />
              End Time
            </label>
            <input
              type="time"
              value={form.endTime}
              onChange={(e) => setForm({ ...form, endTime: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              <IndianRupee className="w-3.5 h-3.5" />
              Total Budget (INR) *
            </label>
            <input
              type="number"
              min="1"
              step="500"
              value={form.totalBudget}
              onChange={(e) => setForm({ ...form, totalBudget: e.target.value })}
              placeholder="e.g., 250000"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            />
            <p className="text-[11px] text-[#321B3A]/65 mt-1 tabular-nums">
              Preview: {Number(form.totalBudget) > 0 ? formatINR(form.totalBudget) : '₹0'}
            </p>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
              <Users className="w-3.5 h-3.5" />
              Expected Guests *
            </label>
            <input
              type="number"
              min="1"
              value={form.guestCount}
              onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
              placeholder="e.g., 150"
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
            <MapPin className="w-3.5 h-3.5" />
            Location / City
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g., Grand Pavilion, Bengaluru"
            className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#321B3A] mb-1.5">
            Additional Notes & Requirements
          </label>
          <textarea
            rows="3"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Theme colors, AV requirements, dietary highlights..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#321B3A] text-white text-sm font-bold hover:bg-[#321B3A]/90 shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#F4B942]" />
            <span>{mode === 'edit' ? 'Save Event Changes' : 'Create Event'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
