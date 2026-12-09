import React, { useEffect, useMemo, useState } from 'react';
import Layout from './components/Layout.jsx';
import Dashboard from './components/Dashboard.jsx';
import EventCreation from './components/EventCreation.jsx';
import BudgetPlanner from './components/BudgetPlanner.jsx';
import GuestManagement from './components/GuestManagement.jsx';
import VenueManagement from './components/VenueManagement.jsx';
import VendorManagement from './components/VendorManagement.jsx';
import TaskManagement from './components/TaskManagement.jsx';
import AIAssistant from './components/AIAssistant.jsx';
import {
  BUDGET_CATEGORIES,
  INITIAL_STATE,
  STORAGE_KEY,
  loadAppState,
  saveAppState,
} from './data/sampleData.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState(() => loadAppState());

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const activeEvent = useMemo(
    () =>
      state.events.find((e) => e.id === state.activeEventId) || state.events[0],
    [state.events, state.activeEventId]
  );

  const allocatedBudget = useMemo(
    () =>
      Object.values(state.budgetAllocations).reduce(
        (sum, val) => sum + (Number(val) || 0),
        0
      ),
    [state.budgetAllocations]
  );

  const handleSelectEvent = (eventId) => {
    setState((prev) => ({ ...prev, activeEventId: eventId }));
  };

  const handleCreateEvent = (newEvent) => {
    setState((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
      activeEventId: newEvent.id,
    }));
    setActiveTab('dashboard');
  };

  const handleUpdateEvent = (updatedEvent) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((e) =>
        e.id === updatedEvent.id ? updatedEvent : e
      ),
    }));
  };

  const handleUpdateTotalBudget = (newBudgetValue) => {
    const clean = Math.max(0, Number(newBudgetValue) || 0);
    setState((prev) => ({
      ...prev,
      events: prev.events.map((e) =>
        e.id === prev.activeEventId ? { ...e, totalBudget: clean } : e
      ),
    }));
  };

  const handleUpdateCategory = (key, amount) => {
    const clean = Math.max(0, Number(amount) || 0);
    setState((prev) => ({
      ...prev,
      budgetAllocations: {
        ...prev.budgetAllocations,
        [key]: clean,
      },
    }));
  };

  const handleAutoDistributeBudget = () => {
    const total = Number(activeEvent?.totalBudget) || 0;
    if (total <= 0) return;

    const next = {};
    let running = 0;
    BUDGET_CATEGORIES.forEach((cat, idx) => {
      if (idx === BUDGET_CATEGORIES.length - 1) {
        next[cat.key] = Math.max(0, total - running);
      } else {
        const share = Math.round((total * cat.suggestedPct) / 100);
        next[cat.key] = share;
        running += share;
      }
    });

    setState((prev) => ({ ...prev, budgetAllocations: next }));
  };

  const handleResetBudget = () => {
    const zeroed = BUDGET_CATEGORIES.reduce((acc, cat) => {
      acc[cat.key] = 0;
      return acc;
    }, {});
    setState((prev) => ({ ...prev, budgetAllocations: zeroed }));
  };

  const handleAddGuest = (guest) => {
    setState((prev) => ({ ...prev, guests: [guest, ...prev.guests] }));
  };

  const handleUpdateGuestRsvp = (id, rsvp) => {
    setState((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => (g.id === id ? { ...g, rsvp } : g)),
    }));
  };

  const handleDeleteGuest = (id) => {
    setState((prev) => ({
      ...prev,
      guests: prev.guests.filter((g) => g.id !== id),
    }));
  };

  const handleSelectVenue = (venueId) => {
    setState((prev) => ({
      ...prev,
      venues: prev.venues.map((v) => ({
        ...v,
        selected: v.id === venueId,
      })),
    }));
  };

  const handleAddVenue = (venue) => {
    setState((prev) => ({ ...prev, venues: [venue, ...prev.venues] }));
  };

  const handleDeleteVenue = (id) => {
    setState((prev) => ({
      ...prev,
      venues: prev.venues.filter((v) => v.id !== id),
    }));
  };

  const handleAddVendor = (vendor) => {
    setState((prev) => ({ ...prev, vendors: [vendor, ...prev.vendors] }));
  };

  const handleUpdateVendorStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.map((v) => (v.id === id ? { ...v, status } : v)),
    }));
  };

  const handleDeleteVendor = (id) => {
    setState((prev) => ({
      ...prev,
      vendors: prev.vendors.filter((v) => v.id !== id),
    }));
  };

  const handleToggleTask = (id) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const handleAddTask = (task) => {
    setState((prev) => ({ ...prev, tasks: [task, ...prev.tasks] }));
  };

  const handleDeleteTask = (id) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const handleSendAiMessage = (userText, replyText) => {
    const time = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setState((prev) => ({
      ...prev,
      aiMessages: [
        ...prev.aiMessages,
        { id: `u-${Date.now()}`, sender: 'user', text: userText, timestamp: time },
        {
          id: `a-${Date.now() + 1}`,
          sender: 'assistant',
          text: replyText,
          timestamp: time,
        },
      ],
    }));
  };

  const handleClearAiChat = () => {
    setState((prev) => ({ ...prev, aiMessages: INITIAL_STATE.aiMessages }));
  };

  const handleResetSampleData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    setActiveTab('dashboard');
  };

  return (
    <Layout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      activeEvent={activeEvent}
      events={state.events}
      onSelectEvent={handleSelectEvent}
      onResetSampleData={handleResetSampleData}
    >
      {activeTab === 'dashboard' && (
        <Dashboard
          activeEvent={activeEvent}
          allocatedBudget={allocatedBudget}
          guests={state.guests}
          venues={state.venues}
          vendors={state.vendors}
          tasks={state.tasks}
          onNavigate={setActiveTab}
        />
      )}

      {activeTab === 'create-event' && (
        <EventCreation
          activeEvent={activeEvent}
          onCreateEvent={handleCreateEvent}
          onUpdateEvent={handleUpdateEvent}
        />
      )}

      {activeTab === 'budget' && (
        <BudgetPlanner
          activeEvent={activeEvent}
          budgetAllocations={state.budgetAllocations}
          onUpdateTotalBudget={handleUpdateTotalBudget}
          onUpdateCategory={handleUpdateCategory}
          onAutoDistribute={handleAutoDistributeBudget}
          onResetBudget={handleResetBudget}
        />
      )}

      {activeTab === 'guests' && (
        <GuestManagement
          guests={state.guests}
          onAddGuest={handleAddGuest}
          onUpdateRsvp={handleUpdateGuestRsvp}
          onDeleteGuest={handleDeleteGuest}
        />
      )}

      {activeTab === 'venues' && (
        <VenueManagement
          venues={state.venues}
          activeEvent={activeEvent}
          onSelectVenue={handleSelectVenue}
          onAddVenue={handleAddVenue}
          onDeleteVenue={handleDeleteVenue}
        />
      )}

      {activeTab === 'vendors' && (
        <VendorManagement
          vendors={state.vendors}
          onAddVendor={handleAddVendor}
          onUpdateVendorStatus={handleUpdateVendorStatus}
          onDeleteVendor={handleDeleteVendor}
        />
      )}

      {activeTab === 'tasks' && (
        <TaskManagement
          tasks={state.tasks}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      )}

      {activeTab === 'ai-assistant' && (
        <AIAssistant
          activeEvent={activeEvent}
          allocatedBudget={allocatedBudget}
          guests={state.guests}
          venues={state.venues}
          vendors={state.vendors}
          tasks={state.tasks}
          aiMessages={state.aiMessages}
          onSendMessage={handleSendAiMessage}
          onClearChat={handleClearAiChat}
        />
      )}
    </Layout>
  );
}
