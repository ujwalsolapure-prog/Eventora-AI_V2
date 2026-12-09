import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, Trash2 } from 'lucide-react';
import { formatINR } from '../data/sampleData.js';

const QUICK_PROMPTS = [
  'Summarize my event readiness',
  'Check my budget & remaining balance',
  'Verify venue capacity vs guests',
  'List high-priority pending tasks',
];

export default function AIAssistant({
  activeEvent,
  allocatedBudget,
  guests,
  venues,
  vendors,
  tasks,
  aiMessages,
  onSendMessage,
  onClearChat,
}) {
  const [input, setInput] = useState('');

  const buildSmartFrontendReply = (query) => {
    const q = query.toLowerCase();
    const totalBudget = Number(activeEvent?.totalBudget) || 0;
    const remaining = totalBudget - allocatedBudget;
    const confirmedGuests = guests.filter((g) => g.rsvp === 'Confirmed').length;
    const selectedVenue = venues.find((v) => v.selected);
    const pendingHighTasks = tasks.filter((t) => !t.completed && t.priority === 'High');

    if (q.includes('budget') || q.includes('balance') || q.includes('cost')) {
      return `Budget Check for "${activeEvent?.name || 'Event'}": Your total budget is ${formatINR(
        totalBudget
      )}, with ${formatINR(allocatedBudget)} allocated across categories. ${
        remaining >= 0
          ? `You still have ${formatINR(remaining)} remaining.`
          : `Warning: You are over budget by ${formatINR(Math.abs(remaining))}.`
      }`;
    }

    if (q.includes('venue') || q.includes('capacity') || q.includes('guest')) {
      const target = Number(activeEvent?.guestCount) || 0;
      if (!selectedVenue) {
        return `You haven't selected a venue yet, and you have ${confirmedGuests} confirmed RSVPs out of ${guests.length} invited (target: ${target}). Head to Venue Management to pick a space.`;
      }
      const fits = selectedVenue.capacity >= target;
      return `Venue & Guest Check: "${selectedVenue.name}" holds up to ${
        selectedVenue.capacity
      } guests (${formatINR(selectedVenue.price)}). Your target guest count is ${target} (${confirmedGuests} confirmed RSVPs so far). ${
        fits
          ? 'Capacity looks great!'
          : 'Heads up: your target guest count exceeds this venue capacity.'
      }`;
    }

    if (q.includes('task') || q.includes('priority') || q.includes('todo')) {
      if (pendingHighTasks.length === 0) {
        return 'Great news! All High-priority tasks are currently marked complete.';
      }
      return `You have ${pendingHighTasks.length} High-priority task(s) still open: ${pendingHighTasks
        .map((t) => `"${t.title}" (${t.due})`)
        .join('; ')}.`;
    }

    const bookedVendors = vendors.filter((v) => v.status === 'Booked').length;
    const completedTasks = tasks.filter((t) => t.completed).length;
    return `Event Readiness Snapshot for "${activeEvent?.name || 'Your Event'}":\n• Budget: ${formatINR(
      allocatedBudget
    )} / ${formatINR(totalBudget)} allocated\n• Guests: ${confirmedGuests}/${
      guests.length
    } RSVPs confirmed\n• Venue: ${selectedVenue ? selectedVenue.name : 'Not selected'}\n• Vendors: ${bookedVendors}/${
      vendors.length
    } booked\n• Tasks: ${completedTasks}/${tasks.length} completed\n(Simulated frontend response — Gemini API will connect in the next stage!)`;
  };

  const handleSend = (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;
    const reply = buildSmartFrontendReply(clean);
    onSendMessage(clean, reply);
    if (!textToSend) setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header Banner */}
      <div className="bg-[#321B3A] text-white rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#F4B942] text-[#321B3A] flex items-center justify-center shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl">
              Eventora AI Assistant
            </h2>
            <p className="text-xs text-[#E8E9ED]/80">
              Frontend Preview • Reads your live localStorage event state (No API key needed yet)
            </p>
          </div>
        </div>

        <button
          onClick={onClearChat}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-[#E8E9ED] self-start sm:self-center"
        >
          <Trash2 className="w-3.5 h-3.5 text-[#F4B942]" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#321B3A]/15 text-xs font-semibold text-[#321B3A] hover:bg-[#F4B942]/30 transition-colors shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Thread */}
      <div className="bg-white rounded-2xl border border-[#321B3A]/10 shadow-sm flex flex-col h-[28rem]">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {aiMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  isUser ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-[#F4B942] text-[#321B3A]'
                      : 'bg-[#321B3A] text-[#F4B942]'
                  }`}
                >
                  {isUser ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'bg-[#321B3A] text-white rounded-tr-none'
                      : 'bg-[#E8E9ED]/70 text-[#321B3A] rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="block text-[10px] opacity-60 mt-1.5 text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-[#E8E9ED] flex items-center gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your budget, venue fit, guest RSVPs, or tasks..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#E8E9ED] bg-[#E8E9ED]/35 text-sm text-[#321B3A] focus:outline-none focus:ring-2 focus:ring-[#F4B942] focus:bg-white"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#321B3A] text-white text-sm font-bold hover:bg-[#321B3A]/90 inline-flex items-center gap-1.5"
          >
            <Send className="w-4 h-4 text-[#F4B942]" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
