import React, { useState } from 'react';
import { Building2, Users, CheckCircle2, Plus, Star, Trash2 } from 'lucide-react';
import { formatINR } from '../data/sampleData.js';

export default function VenueManagement({
  venues,
  activeEvent,
  onSelectVenue,
  onAddVenue,
  onDeleteVenue,
}) {
  const targetGuests = Number(activeEvent?.guestCount) || 0;
  const [form, setForm] = useState({
    name: '',
    city: '',
    capacity: '',
    price: '',
    amenities: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.capacity || !form.price) return;
    onAddVenue({
      id: `v-${Date.now()}`,
      name: form.name.trim(),
      city: form.city.trim() || 'Bengaluru',
      capacity: Number(form.capacity),
      price: Number(form.price),
      amenities: form.amenities.trim() || 'Stage, Seating, Power Backup',
      rating: '4.7',
      selected: false,
    });
    setForm({ name: '', city: '', capacity: '', price: '', amenities: '' });
  };

  return (
    <div className="space-y-6">
      {/* Venue Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {venues.map((venue) => {
          const fitsGuests = targetGuests === 0 || venue.capacity >= targetGuests;
          return (
            <div
              key={venue.id}
              className={`bg-white rounded-2xl p-6 border transition-all shadow-sm flex flex-col justify-between ${
                venue.selected
                  ? 'border-[#321B3A] ring-2 ring-[#F4B942]'
                  : 'border-[#321B3A]/10 hover:border-[#321B3A]/30'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#321B3A]/60">
                      {venue.city}
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#321B3A]">
                      {venue.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E8E9ED] text-xs font-bold text-[#321B3A]">
                    <Star className="w-3.5 h-3.5 text-[#F4B942] fill-[#F4B942]" />
                    <span>{venue.rating}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E8E9ED]/70 text-[#321B3A]">
                    <Users className="w-3.5 h-3.5" />
                    Capacity: {venue.capacity}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-lg ${
                      fitsGuests
                        ? 'bg-[#321B3A]/10 text-[#321B3A]'
                        : 'bg-[#F4B942]/35 text-[#321B3A]'
                    }`}
                  >
                    {fitsGuests
                      ? 'Fits guest count'
                      : `Below ${targetGuests} guests`}
                  </span>
                </div>

                <p className="text-xs text-[#321B3A]/75 leading-relaxed mb-4">
                  {venue.amenities}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E9ED] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-[#321B3A]/60 block">
                    Estimated Cost
                  </span>
                  <span className="font-display font-extrabold text-lg text-[#321B3A] tabular-nums">
                    {formatINR(venue.price)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectVenue(venue.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      venue.selected
                        ? 'bg-[#F4B942] text-[#321B3A]'
                        : 'bg-[#321B3A] text-white hover:bg-[#321B3A]/90'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{venue.selected ? 'Selected Venue' : 'Select Venue'}</span>
                  </button>

                  <button
                    onClick={() => onDeleteVenue(venue.id)}
                    className="p-2 rounded-xl text-[#321B3A]/55 hover:text-[#321B3A] hover:bg-[#E8E9ED]"
                    title="Remove venue"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Venue Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#321B3A]" />
          <h3 className="font-display font-bold text-base text-[#321B3A]">
            Add Custom Venue
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Venue name *"
            className="px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
          />
          <input
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="City"
            className="px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
          />
          <input
            type="number"
            min="1"
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: e.target.value })}
            placeholder="Max capacity *"
            className="px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
          />
          <input
            type="number"
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="Price in INR *"
            className="px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={form.amenities}
            onChange={(e) => setForm({ ...form, amenities: e.target.value })}
            placeholder="Key amenities (e.g., Stage, AC, Parking, Wi-Fi)"
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#321B3A] text-white text-xs font-bold hover:bg-[#321B3A]/90 inline-flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-[#F4B942]" />
            <span>Add Venue</span>
          </button>
        </div>
      </form>
    </div>
  );
}
