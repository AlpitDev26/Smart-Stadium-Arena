"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Accessibility, Users, Clock, Brain, Route, ArrowRight, Shield, Zap } from "lucide-react";
import { navigationRoutes } from "@/lib/mock-data";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const pois = [
  { name: "Washroom N1-A", type: "washroom", distance: "45m", wait: "2 min" },
  { name: "Food Court North", type: "food", distance: "80m", wait: "5 min" },
  { name: "Medical Station M2", type: "medical", distance: "60m", wait: "0 min" },
  { name: "Merchandise Store", type: "shop", distance: "120m", wait: "3 min" },
  { name: "Info Desk N", type: "info", distance: "30m", wait: "1 min" },
  { name: "AED Unit N3", type: "emergency", distance: "25m", wait: "-" },
];

export default function NavigationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight mb-1">Smart Navigation</h1>
        <p className="text-sm text-[var(--text-secondary)]">AI-optimized indoor navigation with accessibility-first routing</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Route, label: "Active Routes", value: "1,247", color: "#0057FF" },
          { icon: Navigation, label: "Avg Walk Time", value: "3.2m", color: "#00C2FF" },
          { icon: Accessibility, label: "Accessible Routes", value: "100%", color: "#16C784" },
          { icon: Shield, label: "Emergency Exits", value: "32", color: "#FF4D4F" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <s.icon className="w-5 h-5 mb-3" style={{ color: s.color }} />
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Stadium Map Placeholder */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:col-span-2 premium-card overflow-hidden">
          <div className="p-5 border-b border-[var(--border)]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Interactive Stadium Map</h3>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0057FF]/10 text-[#0057FF]">2D</button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg)]">3D</button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg)]">AR</button>
              </div>
            </div>
          </div>
          <div className="relative h-[400px] bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] flex items-center justify-center">
            {/* Stylized Stadium SVG */}
            <div className="relative">
              <svg width="320" height="220" viewBox="0 0 320 220">
                <ellipse cx="160" cy="110" rx="150" ry="100" fill="none" stroke="#0057FF" strokeWidth="2" opacity="0.3" />
                <ellipse cx="160" cy="110" rx="120" ry="75" fill="none" stroke="#0057FF" strokeWidth="1.5" opacity="0.2" />
                <ellipse cx="160" cy="110" rx="90" ry="50" fill="#0057FF" opacity={0.08} stroke="#0057FF" strokeWidth="1" />
                <rect x="100" y="80" width="120" height="60" rx="4" fill="#16C784" opacity={0.2} stroke="#16C784" strokeWidth="1" />
                <line x1="160" y1="80" x2="160" y2="140" stroke="#16C784" strokeWidth="0.5" opacity="0.5" />
                <circle cx="160" cy="110" r="15" fill="none" stroke="#16C784" strokeWidth="0.5" opacity="0.5" />
                {/* Zone labels */}
                <text x="160" y="30" textAnchor="middle" fontSize="10" fill="#0057FF" fontWeight="600">NORTH</text>
                <text x="160" y="200" textAnchor="middle" fontSize="10" fill="#0057FF" fontWeight="600">SOUTH</text>
                <text x="20" y="114" textAnchor="middle" fontSize="10" fill="#0057FF" fontWeight="600">WEST</text>
                <text x="300" y="114" textAnchor="middle" fontSize="10" fill="#0057FF" fontWeight="600">EAST</text>
                {/* Hotspot markers */}
                <circle cx="280" cy="90" r="8" fill="#FF4D4F" opacity="0.6"><animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" /></circle>
                <circle cx="120" cy="45" r="6" fill="#F5A623" opacity="0.6"><animate attributeName="r" values="6;9;6" dur="2s" repeatCount="indefinite" /></circle>
              </svg>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-[var(--text-secondary)]">
                <span className="ai-chip !text-[10px]"><Brain className="w-3 h-3" /> AI-optimized routes active</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Route Options */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="space-y-4">
          <div className="premium-card p-5">
            <h3 className="font-bold mb-3">Route Options</h3>
            <div className="space-y-2.5">
              {navigationRoutes.map(r => (
                <div key={r.id} className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] hover:border-[#0057FF]/20 transition-all cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    {r.accessibility ? <Accessibility className="w-4 h-4 text-[#0057FF]" /> : <Navigation className="w-4 h-4 text-[var(--text-secondary)]" />}
                    <div>
                      <div className="text-sm font-medium">{r.name}</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">{r.distance} • {r.time}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${r.congestion === "high" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : r.congestion === "medium" ? "bg-[#F5A623]/10 text-[#F5A623]" : "bg-[#16C784]/10 text-[#16C784]"}`}>{r.congestion}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="premium-card p-5">
            <h3 className="font-bold mb-3">Nearby Points of Interest</h3>
            <div className="space-y-2">
              {pois.map(p => (
                <div key={p.name} className="flex items-center justify-between py-2 border-b border-[var(--border)]/50 last:border-0">
                  <div>
                    <div className="text-sm font-medium">{p.name}</div>
                    <div className="text-[10px] text-[var(--text-secondary)]">{p.distance} away</div>
                  </div>
                  <span className="text-xs text-[var(--text-secondary)]">{p.wait} wait</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
