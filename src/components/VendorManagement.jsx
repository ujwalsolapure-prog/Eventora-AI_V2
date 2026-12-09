import React, { useState } from 'react';
import { Briefcase, Plus, Trash2 } from 'lucide-react';
import { formatINR } from '../data/sampleData.js';

const SERVICES = [
  'Catering',
  'Decor & Lighting',
  'AV & Sound',
  'Photography',
  'Transportation',
  'Entertainment',
];

export default function VendorManagement({
  vendors,
  onAddVendor,
  onUpdateVendorStatus,
  onDeleteVendor,
}) {
  const [serviceFilter, setServiceFilter] = useState('All');
  const [form, setForm] = useState({
    name: '',
    service: 'Catering',
    contact: '',
    cost: '',
  });

  const totalVendorCost = vendors.reduce((sum, v) => sum + (Number(v.cost) || 0), 0);
  const bookedCount = vendors.filter((v) => v.status === 'Booked').length;

  const filtered =
    serviceFilter === 'All'
      ? vendors
      : vendors.filter((v) => v.service === serviceFilter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.cost) return;
    onAddVendor({
      id: `ven-${Date.now()}`,
      name: form.name.trim(),
      service: form.service,
      contact: form.contact.trim() || 'Contact TBD',
      cost: Number(form.cost),
      status: 'Shortlisted',
    });
    setForm({ name: '', service: 'Catering', contact: '', cost: '' });
  };

  return (
    <div className="space-y-6">
      {/* Top Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#321B3A] text-white rounded-2xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-[#E8E9ED]/75 uppercase">
            Total Vendor Quote
          </span>
          <p className="font-display font-extrabold text-2xl text-[#F4B942] mt-1 tabular-nums">
            {formatINR(totalVendorCost)}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm">
          <span className="text-xs font-semibold text-[#321B3A]/65 uppercase">
            Booked Vendors
          </span>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] mt-1 tabular-nums">
            {bookedCount} / {vendors.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm">
          <span className="text-xs font-semibold text-[#321B3A]/65 uppercase">
            Pending Decisions
          </span>
          <p className="font-display font-extrabold text-2xl text-[#321B3A] mt-1 tabular-nums">
            {vendors.length - bookedCount}
          </p>
        </div>
      </div>

      {/* Add Vendor Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-5 border border-[#321B3A]/10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3"
      >
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Vendor business name *"
          className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="md:col-span-2 px-3 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-xs font-semibold"
        >
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
          placeholder="Contact person & phone"
          className="md:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <input
          type="number"
          min="0"
          value={form.cost}
          onChange={(e) => setForm({ ...form, cost: e.target.value })}
          placeholder="Quote (INR) *"
          className="md:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4B942]"
        />
        <button
          type="submit"
          className="md:col-span-2 py-2.5 px-4 rounded-xl bg-[#321B3A] text-white text-xs font-bold hover:bg-[#321B3A]/90 inline-flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-[#F4B942]" />
          <span>Add Vendor</span>
        </button>
      </form>

      {/* Filter + Vendor Cards */}
      <div className="bg-white rounded-2xl p-6 border border-[#321B3A]/10 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#321B3A]" />
            <h3 className="font-display font-bold text-lg text-[#321B3A]">
              Vendor Directory
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', ...SERVICES].map((srv) => (
              <button
                key={srv}
                onClick={() => setServiceFilter(srv)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  serviceFilter === srv
                    ? 'bg-[#321B3A] text-white'
                    : 'bg-[#E8E9ED] text-[#321B3A] hover:bg-[#F4B942]/35'
                }`}
              >
                {srv}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((vendor) => (
            <div
              key={vendor.id}
              className="p-4 rounded-xl bg-[#E8E9ED]/45 border border-[#321B3A]/10 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#321B3A]/60">
                    {vendor.service}
                  </span>
                  <h4 className="font-display font-bold text-base text-[#321B3A]">
                    {vendor.name}
                  </h4>
                  <p className="text-xs text-[#321B3A]/70 mt-0.5">{vendor.contact}</p>
                </div>

                <button
                  onClick={() => onDeleteVendor(vendor.id)}
                  className="p-1.5 rounded-lg text-[#321B3A]/55 hover:text-[#321B3A] hover:bg-white"
                  title="Remove vendor"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#321B3A]/10">
                <span className="font-display font-extrabold text-base text-[#321B3A] tabular-nums">
                  {formatINR(vendor.cost)}
                </span>

                <select
                  value={vendor.status}
                  onChange={(e) => onUpdateVendorStatus(vendor.id, e.target.value)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border-0 cursor-pointer ${
                    vendor.status === 'Booked'
                      ? 'bg-[#321B3A] text-[#F4B942]'
                      : vendor.status === 'Shortlisted'
                      ? 'bg-[#F4B942]/40 text-[#321B3A]'
                      : 'bg-white text-[#321B3A]'
                  }`}
                >
                  <option value="Booked">Booked</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
