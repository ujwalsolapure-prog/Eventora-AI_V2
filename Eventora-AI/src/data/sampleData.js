export const STORAGE_KEY = 'eventora_ai_frontend_v1';

export function formatINR(amount) {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? num : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safe);
}

export function formatDate(dateStr) {
  if (!dateStr) return 'Date TBD';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const BUDGET_CATEGORIES = [
  { key: 'venue', label: 'Venue', color: '#321B3A', suggestedPct: 26 },
  { key: 'catering', label: 'Food & Catering', color: '#F4B942', suggestedPct: 25 },
  { key: 'decor', label: 'Decor & Lighting', color: '#5A3666', suggestedPct: 12 },
  { key: 'entertainment', label: 'Entertainment & AV', color: '#D49A24', suggestedPct: 10 },
  { key: 'transport', label: 'Transportation', color: '#7D578A', suggestedPct: 8 },
  { key: 'marketing', label: 'Marketing & Invites', color: '#9E7BA8', suggestedPct: 7 },
  { key: 'emergency', label: 'Emergency Reserve', color: '#472852', suggestedPct: 7 },
  { key: 'misc', label: 'Miscellaneous', color: '#B8B0C2', suggestedPct: 5 },
];

export const INITIAL_STATE = {
  activeEventId: 'evt-sample-1',
  events: [
    {
      id: 'evt-sample-1',
      name: 'Horizon Tech & Design Summit',
      type: 'Corporate Summit',
      date: '2026-12-20',
      startTime: '09:30',
      endTime: '18:00',
      location: 'Bengaluru Convention Plaza, Hall A',
      guestCount: 180,
      totalBudget: 350000,
      notes: 'Keynote stage, live lunch counter, VIP lounge, and hybrid livestream.',
    },
  ],
  budgetAllocations: {
    venue: 90000,
    catering: 85000,
    decor: 40000,
    entertainment: 35000,
    transport: 25000,
    marketing: 22000,
    emergency: 25000,
    misc: 13000,
  },
  guests: [
    {
      id: 'g-1',
      name: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
      phone: '+91 98201 44210',
      group: 'VIP',
      rsvp: 'Confirmed',
      dietary: 'Vegetarian',
    },
    {
      id: 'g-2',
      name: 'Priya Nair',
      email: 'priya.nair@example.com',
      phone: '+91 98450 31902',
      group: 'Speaker',
      rsvp: 'Confirmed',
      dietary: 'No Restrictions',
    },
    {
      id: 'g-3',
      name: 'Rohan Kulkarni',
      email: 'rohan.k@example.com',
      phone: '+91 99104 77512',
      group: 'General',
      rsvp: 'Pending',
      dietary: 'Jain',
    },
    {
      id: 'g-4',
      name: 'Sneha Iyer',
      email: 'sneha.iyer@example.com',
      phone: '+91 97411 66820',
      group: 'Team',
      rsvp: 'Confirmed',
      dietary: 'Vegan',
    },
    {
      id: 'g-5',
      name: 'Vikramaditya Rao',
      email: 'vikram.rao@example.com',
      phone: '+91 98862 10394',
      group: 'VIP',
      rsvp: 'Declined',
      dietary: 'No Restrictions',
    },
    {
      id: 'g-6',
      name: 'Ananya Sharma',
      email: 'ananya.s@example.com',
      phone: '+91 98112 50941',
      group: 'Speaker',
      rsvp: 'Pending',
      dietary: 'Gluten-Free',
    },
  ],
  venues: [
    {
      id: 'v-1',
      name: 'Bengaluru Convention Plaza — Hall A',
      city: 'Bengaluru',
      capacity: 250,
      price: 90000,
      amenities: 'LED Wall, Green Rooms, Silent DG Backup, Valet Parking',
      rating: '4.8',
      selected: true,
    },
    {
      id: 'v-2',
      name: 'Royal Courtyard Pavilion',
      city: 'Bengaluru',
      capacity: 150,
      price: 68000,
      amenities: 'Garden Lawn, Indoor Dining, Acoustic Ceiling',
      rating: '4.6',
      selected: false,
    },
    {
      id: 'v-3',
      name: 'Skyline Glass Atrium',
      city: 'Mumbai',
      capacity: 320,
      price: 135000,
      amenities: 'Panoramic Skyline, VIP Lounge, High-Speed Fiber',
      rating: '4.9',
      selected: false,
    },
    {
      id: 'v-4',
      name: 'Heritage Lotus Banquet',
      city: 'Hyderabad',
      capacity: 200,
      price: 78000,
      amenities: 'Grand Stage, Dual Catering Bay, Bridal & VIP Suites',
      rating: '4.5',
      selected: false,
    },
  ],
  vendors: [
    {
      id: 'ven-1',
      name: 'Saffron & Spice Gourmet Caterers',
      service: 'Catering',
      contact: 'Karan Kapoor • +91 98220 11840',
      cost: 85000,
      status: 'Booked',
    },
    {
      id: 'ven-2',
      name: 'Marigold Loom Decor Studio',
      service: 'Decor & Lighting',
      contact: 'Meera Joshi • +91 98711 22905',
      cost: 40000,
      status: 'Booked',
    },
    {
      id: 'ven-3',
      name: 'PulseWave Pro AV & Stage',
      service: 'AV & Sound',
      contact: 'Arjun Verma • +91 99001 55432',
      cost: 35000,
      status: 'Shortlisted',
    },
    {
      id: 'ven-4',
      name: 'FrameCraft Candid Films',
      service: 'Photography',
      contact: 'Nisha Menon • +91 97310 88219',
      cost: 28000,
      status: 'Pending',
    },
    {
      id: 'ven-5',
      name: 'MetroFleet Executive Shuttles',
      service: 'Transportation',
      contact: 'Deepak Nair • +91 98400 71203',
      cost: 25000,
      status: 'Booked',
    },
  ],
  tasks: [
    {
      id: 't-1',
      title: 'Lock venue contract and verify generator backup clause',
      category: 'Venue',
      assignee: 'Event Lead',
      priority: 'High',
      due: '10 Days Left',
      completed: true,
    },
    {
      id: 't-2',
      title: 'Finalize vegetarian, Jain, and vegan menu count with caterer',
      category: 'Catering',
      assignee: 'Hospitality Team',
      priority: 'High',
      due: '7 Days Left',
      completed: false,
    },
    {
      id: 't-3',
      title: 'Approve stage backdrop mockup and marigold floral palette',
      category: 'Decor',
      assignee: 'Design Lead',
      priority: 'Medium',
      due: '6 Days Left',
      completed: true,
    },
    {
      id: 't-4',
      title: 'Send QR check-in passes and venue map to confirmed guests',
      category: 'Guests',
      assignee: 'Registration Desk',
      priority: 'High',
      due: '4 Days Left',
      completed: false,
    },
    {
      id: 't-5',
      title: 'Schedule AV soundcheck and wireless mic frequency test',
      category: 'AV & Sound',
      assignee: 'Tech Crew',
      priority: 'Medium',
      due: '2 Days Left',
      completed: false,
    },
    {
      id: 't-6',
      title: 'Confirm airport & hotel shuttle pickup timings for VIP speakers',
      category: 'Transport',
      assignee: 'Logistics Lead',
      priority: 'Low',
      due: '1 Day Left',
      completed: false,
    },
  ],
  aiMessages: [
    {
      id: 'ai-1',
      sender: 'assistant',
      timestamp: '09:30 AM',
      text: 'Hello! I am Eventora AI (Phase 1 Frontend Assistant). I can analyze your live event details, budget balance, guest RSVPs, venue capacity, and pending tasks right inside your browser—no backend or external API required yet. Try a quick prompt below!',
    },
  ],
};

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_STATE,
      ...parsed,
      events: Array.isArray(parsed.events) && parsed.events.length > 0 ? parsed.events : INITIAL_STATE.events,
      guests: Array.isArray(parsed.guests) ? parsed.guests : INITIAL_STATE.guests,
      venues: Array.isArray(parsed.venues) ? parsed.venues : INITIAL_STATE.venues,
      vendors: Array.isArray(parsed.vendors) ? parsed.vendors : INITIAL_STATE.vendors,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : INITIAL_STATE.tasks,
      aiMessages: Array.isArray(parsed.aiMessages) && parsed.aiMessages.length > 0 ? parsed.aiMessages : INITIAL_STATE.aiMessages,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
