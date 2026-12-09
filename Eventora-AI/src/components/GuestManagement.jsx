import React, { useState } from 'react';
import { UserPlus, Search, Trash2, Users } from 'lucide-react';

export default function GuestManagement({
  guests,
  onAddGuest,
  onUpdateRsvp,
  onDeleteGuest,
}) {
  const [search, setSearch] = useState('');
  const [rsvpFilter, setRsvpFilter] = useState('All');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    group: 'General',
    dietary: 'Vegetarian',
  });

  const confirmed = guests.filter((g) => g.rsvp === 'Confirmed').length;
  const pending = guests.filter((g) => g.rsvp === 'Pending').length;
  const declined = guests.filter((g) => g.rsvp === 'Declined').length;

  const filtered = guests.filter((g) => {
    const matchesSearch =
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.email.toLowerCase().includes(search.toLowerCase());
    const matchesRsvp = rsvpFilter === 'All' || g.rsvp === rsvpFilter;
    return matchesSearch && matchesRsvp;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddGuest({
      id: `g-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim() || 'guest@example.com',
      phone: form.phone.trim() || '+91 —',
      group: form.group,
      rsvp: 'Pending',
      dietary: form.dietary,
    });
    setForm({
      name: '',
      email: '',
      phone: '',
      group: 'General',
      dietary: 'Vegetarian',
    });
  };

  return (
    <div className="space-y-6">
      {/* RSVP Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-[#321B3A]/10 shadow-sm">
          <span className="text-xs font-bold text-[#321B3A]/65">Total Invited</span>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] mt-1 tabular-nums">
            {guests.length}
          </p>
        </div>
        <div className="bg-[#321B3A] text-white rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-bold text-[#E8E9ED]/80">Confirmed</span>
          <p className="font-display font-extrabold text-2xl text-[#F4B942] mt-1 tabular-nums">
            {confirmed}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-[#321B3A]/10 shadow-sm">
          <span className="text-xs font-bold text-[#321B3A]/65">Pending</span>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] mt-1 tabular-nums">
            {pending}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-[#321B3A]/10 shadow-sm">
          <span className="text-xs font-bold text-[#321B3A]/65">Declined</span>
          <p className="font-display font-extrabold text-2xl text-[#321B3A]/70 mt-1 tabular-nums">
            {declined}
          </p>
        </div>
      </div>

      {/* Add Guest Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3"
      >
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Guest full name *"
          className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email address"
          className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <input
          type="text"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Phone (+91 ...)"
          className="md:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <select
          value={form.group}
          onChange={(e) => setForm({ ...form, group: e.target.value })}
          className="md:col-span-2 px-3 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-xs font-semibold"
        >
          <option value="General">General</option>
          <option value="VIP">VIP</option>
          <option value="Speaker">Speaker</option>
          <option value="Team">Team</option>
        </select>
        <button
          type="submit"
          className="md:col-span-2 py-2.5 px-4 rounded-xl bg-[#321B3A] text-white text-xs font-bold hover:bg-[#321B3A]/90 inline-flex items-center justify-center gap-1.5"
        >
          <UserPlus className="w-4 h-4 text-[#F4B942]" />
          <span>Add Guest</span>
        </button>
      </form>

      {/* Search & Guest Table */}
      <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#321B3A]/50 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest by name or email..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Confirmed', 'Pending', 'Declined'].map((status) => (
              <button
                key={status}
                onClick={() => setRsvpFilter(status)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  rsvpFilter === status
                    ? 'bg-[#321B3A] text-white'
                    : 'bg-[#E8E9ED] text-[#321B3A] hover:bg-[#F4B942]/35'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E8E9ED] text-xs uppercase text-[#321B3A]/65">
                <th className="py-3 px-3 font-bold">Guest</th>
                <th className="py-3 px-3 font-bold">Group</th>
                <th className="py-3 px-3 font-bold">Dietary</th>
                <th className="py-3 px-3 font-bold">RSVP Status</th>
                <th className="py-3 px-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E9ED]">
              {filtered.map((guest) => (
                <tr key={guest.id} className="hover:bg-[#E8E9ED]/30">
                  <td className="py-3 px-3">
                    <p className="font-bold text-[#321B3A]">{guest.name}</p>
                    <p className="text-xs text-[#321B3A]/65">
                      {guest.email} • {guest.phone}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#E8E9ED] text-[#321B3A] text-xs font-semibold">
                      {guest.group}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#321B3A]/75">
                    {guest.dietary}
                  </td>
                  <td className="py-3 px-3">
                    <select
                      value={guest.rsvp}
                      onChange={(e) => onUpdateRsvp(guest.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border-0 cursor-pointer ${
                        guest.rsvp === 'Confirmed'
                          ? 'bg-[#321B3A] text-[#F4B942]'
                          : guest.rsvp === 'Pending'
                          ? 'bg-[#F4B942]/35 text-[#321B3A]'
                          : 'bg-[#E8E9ED] text-[#321B3A]/65'
                      }`}
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Pending">Pending</option>
                      <option value="Declined">Declined</option>
                    </select>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => onDeleteGuest(guest.id)}
                      className="p-1.5 rounded-lg text-[#321B3A]/60 hover:text-[#321B3A] hover:bg-[#E8E9ED]"
                      title="Remove guest"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-xs text-[#321B3A]/65">
                    <Users className="w-5 h-5 mx-auto mb-1 opacity-50" />
                    No guests match the current search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
