// ═══════════════════════════════════════════════════════
// StadiumIQ AI — Mock Data Engine
// Simulates real-time stadium intelligence data
// ═══════════════════════════════════════════════════════

export const stadiumStats = {
  stadiumName: "MetLife Stadium, New York/New Jersey" as string,
  totalCapacity: 82500,
  currentOccupancy: 78432,
  occupancyRate: 95.1,
  activeGates: 26,
  totalGates: 28,
  activeVolunteers: 450,
  totalVolunteers: 500,
  activeSecurity: 280,
  medicalStaff: 64,
  avgWaitTime: 3.8,
  ticketsSold: 81900,
  fanSatisfaction: 96.4,
  activeIncidents: 2,
  resolvedIncidents: 84,
  temperature: 24,
  humidity: 58,
  weatherCondition: "Clear Sky" as string,
  matchPhase: "2nd Half — 74'" as string,
  homeTeam: "USA",
  awayTeam: "Germany",
  homeScore: 2,
  awayScore: 1,
  nextMatch: "Mexico vs Argentina — Tomorrow 19:00",
};

export const crowdZones = [
  { id: "N1", name: "North Stand - Lower", occupancy: 92, density: "high", risk: "warning", capacity: 8000, current: 7360 },
  { id: "N2", name: "North Stand - Upper", occupancy: 78, density: "medium", risk: "normal", capacity: 6000, current: 4680 },
  { id: "S1", name: "South Stand - Lower", occupancy: 88, density: "high", risk: "normal", capacity: 8000, current: 7040 },
  { id: "S2", name: "South Stand - Upper", occupancy: 71, density: "medium", risk: "normal", capacity: 6000, current: 4260 },
  { id: "E1", name: "East Stand - Lower", occupancy: 96, density: "critical", risk: "critical", capacity: 8000, current: 7680 },
  { id: "E2", name: "East Stand - Upper", occupancy: 85, density: "high", risk: "normal", capacity: 6000, current: 5100 },
  { id: "W1", name: "West Stand - Lower", occupancy: 82, density: "medium", risk: "normal", capacity: 8000, current: 6560 },
  { id: "W2", name: "West Stand - Upper", occupancy: 69, density: "low", risk: "normal", capacity: 6000, current: 4140 },
  { id: "VIP", name: "VIP Lounge", occupancy: 73, density: "low", risk: "normal", capacity: 2000, current: 1460 },
  { id: "MEDIA", name: "Media Center", occupancy: 61, density: "low", risk: "normal", capacity: 500, current: 305 },
  { id: "CON-N", name: "North Concourse", occupancy: 89, density: "high", risk: "warning", capacity: 4000, current: 3560 },
  { id: "CON-S", name: "South Concourse", occupancy: 76, density: "medium", risk: "normal", capacity: 4000, current: 3040 },
];

export const aiRecommendations = [
  {
    id: 1,
    type: "critical" as const,
    title: "FIFA Gate E3 Surge - MetLife East Concourse",
    description: "AI predicts crowd flow congestion exceeding safety thresholds in 8 minutes. Redirecting entry gates flow to South Concourse per FIFA Safety Directive Sec-2A.",
    action: "Redirect Gate Flow",
    module: "Crowd Intelligence",
    timestamp: "2 min ago",
    confidence: 98,
  },
  {
    id: 2,
    type: "warning" as const,
    title: "Concession Queue Peak at Food Court N",
    description: "Wait time reached 14 minutes. Suggest opening auxiliary volunteer service point VC-6 to handle spectator surge before half-time.",
    action: "Open Service Point",
    module: "Operations",
    timestamp: "4 min ago",
    confidence: 94,
  },
  {
    id: 3,
    type: "info" as const,
    title: "NJ Transit Post-Match Train Sync",
    description: "Match phase at 74'. Synchronizing shuttle dispatch intervals with NJ Transit rail departures to clear regional congestion.",
    action: "Sync Transit Schedule",
    module: "Transportation",
    timestamp: "5 min ago",
    confidence: 91,
  },
  {
    id: 4,
    type: "success" as const,
    title: "FIFA Green Goals HVAC Target Met",
    description: "AI carbon-neutral HVAC power reduction active in VIP boxes. Saved 420 kWh this period, supporting the FIFA 2026 Carbon-Neutral pledge.",
    action: "View Report",
    module: "Sustainability",
    timestamp: "8 min ago",
    confidence: 96,
  },
  {
    id: 5,
    type: "warning" as const,
    title: "Reposition Medical Response Team M3",
    description: "Increased seating density in Sector E1 requires medical unit placement adjustments per FIFA Matchday Medical Regulations.",
    action: "Reposition Team",
    module: "Medical AI",
    timestamp: "6 min ago",
    confidence: 90,
  },
  {
    id: 6,
    type: "info" as const,
    title: "FIFA 2026 Weather Watch stand-by",
    description: "Light precipitation forecast in 35 minutes. Pre-activating MetLife roof closure sequence and informing volunteer marshals.",
    action: "Activate Protocol",
    module: "Command Center",
    timestamp: "10 min ago",
    confidence: 95,
  },
];

export const securityIncidents = [
  { id: 1, type: "unauthorized_access", location: "Gate E2", severity: "high", status: "active", time: "14:23", description: "Individual attempting entry with invalid credential" },
  { id: 2, type: "unattended_bag", location: "North Concourse", severity: "medium", status: "investigating", time: "14:18", description: "Unattended bag detected near food court area" },
  { id: 3, type: "crowd_disturbance", location: "Section N1-Row 12", severity: "low", status: "monitoring", time: "14:10", description: "Minor disagreement between spectators" },
  { id: 4, type: "lost_child", location: "South Concourse", severity: "high", status: "resolved", time: "13:55", description: "Child reunited with family at Info Desk S2" },
  { id: 5, type: "medical", location: "Section E1-Row 8", severity: "medium", status: "responding", time: "14:25", description: "Fan experiencing heat-related symptoms" },
];

export const transportData = {
  metro: { capacity: 85, nextTrain: "3 min", passengers: 12400, status: "operational" },
  bus: { capacity: 72, routes: 8, passengers: 4200, status: "operational" },
  taxi: { available: 45, avgWait: "6 min", rides: 890, status: "operational" },
  rideshare: { drivers: 120, avgWait: "4 min", rides: 1560, status: "high_demand" },
  parking: {
    lots: [
      { name: "Lot A", capacity: 2000, occupied: 1840, rate: 92, status: "near_full" },
      { name: "Lot B", capacity: 3000, occupied: 2730, rate: 91, status: "near_full" },
      { name: "Lot C", capacity: 2500, occupied: 1875, rate: 75, status: "available" },
      { name: "Lot D", capacity: 2000, occupied: 1200, rate: 60, status: "available" },
      { name: "VIP Parking", capacity: 500, occupied: 365, rate: 73, status: "available" },
    ],
    totalSpaces: 10000,
    totalOccupied: 8010,
  },
  congestionLevel: 72,
  estimatedExitTime: "35 min",
};

export const medicalData = {
  activeRequests: 3,
  resolvedToday: 14,
  avgResponseTime: "2.4 min",
  aedLocations: 16,
  staffOnDuty: 48,
  ambulancesReady: 4,
  hospitals: [
    { name: "City General Hospital", distance: "4.2 km", eta: "8 min", beds: 12 },
    { name: "St. Mary Medical Center", distance: "6.8 km", eta: "14 min", beds: 8 },
    { name: "University Hospital", distance: "9.1 km", eta: "18 min", beds: 22 },
  ],
  recentCases: [
    { id: 1, type: "Heat Exhaustion", location: "Section E1", severity: "moderate", status: "treating", time: "14:25" },
    { id: 2, type: "Sprained Ankle", location: "Stairwell N3", severity: "minor", status: "treated", time: "14:12" },
    { id: 3, type: "Allergic Reaction", location: "Food Court S", severity: "moderate", status: "monitoring", time: "13:58" },
    { id: 4, type: "Chest Pain", location: "VIP Lounge", severity: "high", status: "transported", time: "13:42" },
  ],
};

export const volunteerData = {
  totalVolunteers: 400,
  activeNow: 342,
  onBreak: 38,
  offDuty: 20,
  tasksCompleted: 1247,
  tasksPending: 89,
  avgRating: 4.8,
  shifts: [
    { name: "Morning", time: "06:00-14:00", volunteers: 180, status: "completed" },
    { name: "Afternoon", time: "14:00-22:00", volunteers: 342, status: "active" },
    { name: "Evening", time: "22:00-02:00", volunteers: 120, status: "upcoming" },
  ],
  topVolunteers: [
    { name: "Sarah Chen", role: "Team Lead", tasks: 24, rating: 5.0, avatar: "SC" },
    { name: "Marco Rivera", role: "Guide", tasks: 21, rating: 4.9, avatar: "MR" },
    { name: "Aisha Patel", role: "First Aid", tasks: 19, rating: 4.9, avatar: "AP" },
    { name: "James Kim", role: "Security", tasks: 18, rating: 4.8, avatar: "JK" },
  ],
};

export const sustainabilityData = {
  energyUsage: { current: 4.2, max: 8.0, unit: "MW", change: -18 },
  waterUsage: { current: 12400, max: 25000, unit: "L/hr", change: -12 },
  wasteCollected: { current: 2.8, max: 5.0, unit: "tons", recycled: 68 },
  carbonFootprint: { current: 12.4, target: 15.0, unit: "tCO₂e", change: -22 },
  solarGeneration: { current: 1.8, max: 2.5, unit: "MW", contribution: 42 },
  greenScore: 87,
  recommendations: [
    "Reduce lighting in empty zones to save 340 kWh",
    "Water recycling system operating at 89% efficiency",
    "Switch to eco-mode HVAC in 15 minutes (post-match)",
    "Deploy additional recycling bins in North Concourse",
  ],
};

export const operationsData = {
  matchTimeline: [
    { time: "06:00", event: "Stadium opens for staff", status: "completed" },
    { time: "10:00", event: "Security briefing", status: "completed" },
    { time: "12:00", event: "Gates open for early entry", status: "completed" },
    { time: "14:00", event: "Standard gates open", status: "completed" },
    { time: "15:30", event: "Pre-match entertainment", status: "completed" },
    { time: "16:00", event: "Kickoff — Brazil vs Germany", status: "completed" },
    { time: "16:47", event: "Half-time", status: "completed" },
    { time: "17:02", event: "Second half begins", status: "active" },
    { time: "17:47", event: "Full-time (estimated)", status: "upcoming" },
    { time: "18:30", event: "Stadium evacuation complete", status: "upcoming" },
    { time: "20:00", event: "Next match — Argentina vs France", status: "upcoming" },
  ],
  equipment: { operational: 94, maintenance: 4, offline: 2 },
  broadcasts: { cameras: 32, active: 28, networks: 12 },
};

export const chatMessages = [
  { id: 1, role: "assistant" as const, content: "Welcome to StadiumIQ AI Assistant! 🏟️ I can help you with navigation, food, tickets, emergencies, and more. How can I assist you today?", timestamp: "14:00" },
  { id: 2, role: "user" as const, content: "Where's the nearest washroom from Section N1?", timestamp: "14:02" },
  { id: 3, role: "assistant" as const, content: "The nearest washrooms from Section N1 are:\n\n📍 **Washroom N1-A** — 45m walk (Turn left at Concourse N, 2nd corridor)\n→ Current wait: ~2 min | 8 stalls available\n\n📍 **Washroom N1-B** — 60m walk (Near Gate N3)\n→ Current wait: ~4 min | 5 stalls available\n\n🚻 **Accessible Washroom** — 50m (Elevator N1, Level 1)\n→ No wait | Wheelchair accessible\n\nI recommend **Washroom N1-A** for the shortest wait. Want me to show you the route?", timestamp: "14:02" },
  { id: 4, role: "user" as const, content: "What food options are nearby?", timestamp: "14:05" },
  { id: 5, role: "assistant" as const, content: "Here are food options near Section N1:\n\n🍕 **Stadium Pizza** — 30m\n→ Wait: ~5 min | ⭐ 4.5\n\n🌮 **Taco Express** — 45m  \n→ Wait: ~3 min | ⭐ 4.7 | 🔥 Most Popular\n\n🍔 **Burger Station** — 55m\n→ Wait: ~8 min | ⭐ 4.3\n\n🥗 **Fresh & Green** — 40m\n→ Wait: ~2 min | ⭐ 4.6 | 🌿 Vegan Options\n\n☕ **Coffee Corner** — 35m\n→ Wait: ~1 min | ⭐ 4.4\n\n**AI Tip:** Taco Express has the best reviews and short wait time right now! The crowd usually peaks in 10 minutes, so I'd suggest ordering soon. 🎯", timestamp: "14:05" },
];

export const executiveSummary = {
  overallStatus: "Operational — FIFA 2026 Matchday Mode",
  riskLevel: "Low to Moderate",
  topPriorities: [
    { title: "MetLife East Stand Lower flow", severity: "high", details: "Concourse E at 95.1% — active entry gates redistribution active" },
    { title: "Precipitation protocol readiness", severity: "low", details: "Weather watch active — roof sequence ready for standby" },
    { title: "NJ Transit Post-Match Coordination", severity: "medium", details: "Shuttle dispatch synchronized to clear regional rail lines" },
  ],
  kpis: [
    { label: "Fan Satisfaction", value: 96.4, unit: "%", trend: "+2.1%", status: "success" },
    { label: "Avg Response Time", value: 2.4, unit: "min", trend: "-0.8min", status: "success" },
    { label: "Incident Resolution", value: 97.2, unit: "%", trend: "+5.1%", status: "success" },
    { label: "Energy Efficiency", value: 89.2, unit: "%", trend: "+18.4%", status: "success" },
    { label: "Crowd Safety Score", value: 94, unit: "/100", trend: "-1", status: "success" },
    { label: "Transit Efficiency", value: 84, unit: "/100", trend: "+6", status: "success" },
  ],
  aiNarrative: `Current stadium operations are in active FIFA World Cup 2026 Matchday mode at MetLife Stadium, NY/NJ. Occupancy has reached 95.1% of the 82,500 capacity. The AI system has proactively initiated crowd redistribution protocols, redirecting approximately 420 fans from East Stand entry turnstiles to South Concourse Gates to prevent congestion bottlenecks.
  
  Weather intelligence registers clear skies but maintains a stand-by protocol for light regional precipitation. Umbrella distribution volunteer groups and indoor zone HVAC optimizations have been successfully deployed.
  
  Fan satisfaction is leading at 96.4%, driven by AI-optimized food court line dispatching, which has successfully reduced wait times below 4 minutes.
  
  Sustainability systems show high efficiency under the FIFA Green Goal directive: HVAC units in unoccupied media centers and lounges are operating in low-consumption eco-mode, representing an estimated carbon emission reduction of 22% for this event.
  
  Post-match exit planning is coordinated with the New Jersey Department of Transportation. Automated transit telemetry is synchronizing shuttle bus loops with incoming NJ Transit train arrivals to clear the stadium plaza within 35 minutes after full-time.`,
};

export const occupancyTimeline = [
  { time: "12:00", value: 8 },
  { time: "12:30", value: 15 },
  { time: "13:00", value: 28 },
  { time: "13:30", value: 42 },
  { time: "14:00", value: 58 },
  { time: "14:30", value: 71 },
  { time: "15:00", value: 78 },
  { time: "15:30", value: 82 },
  { time: "16:00", value: 84 },
  { time: "16:30", value: 83 },
  { time: "17:00", value: 84 },
];

export const crowdPrediction = [
  { time: "Now", actual: 84, predicted: 84 },
  { time: "+15m", actual: null, predicted: 85 },
  { time: "+30m", actual: null, predicted: 86 },
  { time: "+45m", actual: null, predicted: 84 },
  { time: "+60m", actual: null, predicted: 78 },
  { time: "+90m", actual: null, predicted: 62 },
  { time: "+120m", actual: null, predicted: 35 },
];

export const navigationRoutes = [
  { id: 1, name: "Standard Route", distance: "120m", time: "3 min", accessibility: false, congestion: "medium" },
  { id: 2, name: "Fastest Route", distance: "95m", time: "2 min", accessibility: false, congestion: "high" },
  { id: 3, name: "Wheelchair Route", distance: "140m", time: "4 min", accessibility: true, congestion: "low" },
  { id: 4, name: "Family Route", distance: "130m", time: "3.5 min", accessibility: true, congestion: "low" },
  { id: 5, name: "Emergency Exit", distance: "80m", time: "1.5 min", accessibility: false, congestion: "low" },
];

export type RecommendationType = "critical" | "warning" | "info" | "success";
