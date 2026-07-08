"use client";

import { motion } from "framer-motion";
import { Truck, Car, Train, Bus, MapPin, Navigation, Brain, Clock, TrendingDown, AlertTriangle } from "lucide-react";
import { transportData } from "@/lib/mock-data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const modeData = [
  { name: "Metro", passengers: 12400, icon: Train, color: "#0057FF", status: "operational" },
  { name: "Bus", passengers: 4200, icon: Bus, color: "#16C784", status: "operational" },
  { name: "Taxi", passengers: 890, icon: Car, color: "#F5A623", status: "operational" },
  { name: "Rideshare", passengers: 1560, icon: Navigation, color: "#8B5CF6", status: "high_demand" },
];

const congestionTimeline = [
  { time: "12:00", level: 25 }, { time: "13:00", level: 45 }, { time: "14:00", level: 68 },
  { time: "15:00", level: 72 }, { time: "16:00", level: 58 }, { time: "17:00", level: 72 },
  { time: "18:00", level: 85 }, { time: "19:00", level: 65 },
];

export default function Transportation() {
  const parkingPie = transportData.parking.lots.map(l => ({ name: l.name, value: l.occupied, fill: l.rate > 85 ? "#FF4D4F" : l.rate > 70 ? "#F5A623" : "#16C784" }));

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Transportation Intelligence</h1>
          <span className="live-indicator">LIVE</span>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">Multi-modal transport coordination & AI traffic management</p>
      </div>

      {/* Mode Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {modeData.map((mode, i) => (
          <motion.div key={mode.name} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${mode.color}12` }}>
                <mode.icon className="w-5 h-5" style={{ color: mode.color }} />
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${mode.status === "high_demand" ? "bg-[#F5A623]/10 text-[#F5A623]" : "bg-[#16C784]/10 text-[#16C784]"}`}>
                {mode.status === "high_demand" ? "HIGH DEMAND" : "ACTIVE"}
              </span>
            </div>
            <div className="text-xl font-extrabold">{mode.passengers.toLocaleString()}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{mode.name} Passengers</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Congestion Chart */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:col-span-2 premium-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold">Road Congestion Index</h3>
              <p className="text-xs text-[var(--text-secondary)]">Current: {transportData.congestionLevel}% — Est. exit time: {transportData.estimatedExitTime}</p>
            </div>
            <span className="ai-chip !text-[10px]"><Brain className="w-3 h-3" /> AI routing active</span>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={congestionTimeline}>
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                <Bar dataKey="level" radius={[6, 6, 0, 0]} barSize={32}>
                  {congestionTimeline.map((e, i) => (
                    <Cell key={i} fill={e.level > 75 ? "#FF4D4F" : e.level > 50 ? "#F5A623" : "#16C784"} fillOpacity={0.75} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI Suggestions */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-[#0057FF]" />
            <h3 className="font-bold">AI Suggestions</h3>
          </div>
          <div className="space-y-3">
            {[
              { title: "Use Metro Line 3", desc: "Fastest exit — 18 min to downtown", priority: "recommended" },
              { title: "Avoid Route 7", desc: "Major congestion expected post-match", priority: "warning" },
              { title: "Lot D has spaces", desc: "60% capacity — redirect incoming traffic", priority: "info" },
              { title: "Rideshare surge", desc: "Pre-book now — prices will increase 2.4x", priority: "warning" },
            ].map((s, i) => (
              <div key={i} className={`p-3 rounded-xl border ${s.priority === "recommended" ? "border-[#16C784]/20 bg-[#16C784]/5" : s.priority === "warning" ? "border-[#F5A623]/20 bg-[#F5A623]/5" : "border-[#0057FF]/20 bg-[#0057FF]/5"}`}>
                <div className="text-sm font-semibold">{s.title}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Parking */}
      <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="premium-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Parking Status</h3>
          <div className="text-sm text-[var(--text-secondary)]">
            {transportData.parking.totalOccupied.toLocaleString()} / {transportData.parking.totalSpaces.toLocaleString()} spaces occupied
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {transportData.parking.lots.map(lot => (
            <div key={lot.name} className="p-4 rounded-xl border border-[var(--border)] text-center">
              <div className="text-sm font-semibold mb-2">{lot.name}</div>
              <div className="relative w-16 h-16 mx-auto">
                <svg viewBox="0 0 36 36" className="w-full h-full progress-ring">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--border)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.5" fill="none" strokeWidth="3" strokeLinecap="round"
                    stroke={lot.rate > 85 ? "#FF4D4F" : lot.rate > 70 ? "#F5A623" : "#16C784"}
                    strokeDasharray={`${lot.rate} ${100 - lot.rate}`} strokeDashoffset="25" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">{lot.rate}%</div>
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-2">{lot.occupied}/{lot.capacity}</div>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${lot.status === "near_full" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : "bg-[#16C784]/10 text-[#16C784]"}`}>
                {lot.status === "near_full" ? "NEAR FULL" : "AVAILABLE"}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
