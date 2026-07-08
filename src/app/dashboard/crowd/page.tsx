"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, AlertTriangle, TrendingUp, Brain, ChevronRight, Activity, Eye, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { crowdZones, crowdPrediction } from "@/lib/mock-data";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, LineChart, Line, Legend } from "recharts";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const queueData = [
  { name: "Food Court N", wait: 12, trend: "up" },
  { name: "Food Court S", wait: 6, trend: "down" },
  { name: "Washroom N1", wait: 4, trend: "stable" },
  { name: "Washroom S1", wait: 2, trend: "down" },
  { name: "Merchandise", wait: 8, trend: "up" },
  { name: "Gate E3", wait: 5, trend: "up" },
];

const hotspots = [
  { zone: "East Stand Lower", risk: 92, status: "critical", prediction: "Congestion in 8 min" },
  { zone: "North Concourse", risk: 76, status: "warning", prediction: "Peak in 15 min" },
  { zone: "South Food Court", risk: 68, status: "elevated", prediction: "Stable for 20 min" },
  { zone: "Gate Cluster E", risk: 85, status: "warning", prediction: "Surge expected at half-time" },
];

export default function CrowdIntelligence() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const heatmapGrid = Array.from({ length: 64 }, (_, i) => ({
    id: i,
    density: Math.random() * 100,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Crowd Intelligence</h1>
            <span className="live-indicator">LIVE</span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">AI-powered real-time crowd analytics and prediction</p>
        </div>
        <div className="ai-chip"><Brain className="w-3.5 h-3.5" /> AI predictions active</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Avg Density", value: "72%", color: "#0057FF", icon: Users, change: "+3%" },
          { label: "Hotspots", value: "4", color: "#FF4D4F", icon: AlertTriangle, change: "+1" },
          { label: "Queue Avg", value: "6.2m", color: "#F5A623", icon: Activity, change: "-2.1m" },
          { label: "Safety Score", value: "91", color: "#16C784", icon: Eye, change: "-3" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}12` }}>
                <s.icon className="w-4.5 h-4.5" style={{ color: s.color }} />
              </div>
              <span className={`text-xs font-semibold flex items-center gap-0.5 ${s.change.startsWith("+") && s.label !== "Queue Avg" ? "text-[#FF4D4F]" : "text-[#16C784]"}`}>
                {s.change.startsWith("-") ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}{s.change}
              </span>
            </div>
            <div className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Prediction Chart */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:col-span-2 premium-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold">Crowd Prediction</h3>
              <p className="text-xs text-[var(--text-secondary)]">AI-forecasted occupancy for next 2 hours</p>
            </div>
            <span className="ai-chip !text-[10px]"><Brain className="w-3 h-3" /> 94% accuracy</span>
          </div>
          <div className="h-[260px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={crowdPrediction}>
                  <defs>
                    <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00C2FF" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#00C2FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="actual" stroke="#0057FF" strokeWidth={2.5} dot={{ r: 4 }} name="Actual" connectNulls={false} />
                  <Line type="monotone" dataKey="predicted" stroke="#00C2FF" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3 }} name="Predicted" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-secondary)]">Loading crowd predictions...</div>
            )}
          </div>
        </motion.div>

        {/* Density Heatmap */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
          <h3 className="font-bold mb-1">Density Heatmap</h3>
          <p className="text-xs text-[var(--text-secondary)] mb-4">Real-time stadium grid</p>
          <div className="grid grid-cols-8 gap-1">
            {heatmapGrid.map(cell => (
              <div key={cell.id} className="aspect-square rounded-sm transition-all hover:scale-110 cursor-pointer"
                style={{
                  background: cell.density > 85 ? "rgba(255,77,79,0.7)" : cell.density > 65 ? "rgba(245,166,35,0.5)" : cell.density > 40 ? "rgba(0,87,255,0.3)" : "rgba(22,199,132,0.2)",
                }}
                title={`Density: ${Math.round(cell.density)}%`} />
            ))}
          </div>
          <div className="flex items-center justify-center gap-3 mt-3 text-[10px] text-[var(--text-secondary)]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: "rgba(22,199,132,0.4)" }} /> Low</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: "rgba(0,87,255,0.5)" }} /> Med</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: "rgba(245,166,35,0.6)" }} /> High</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: "rgba(255,77,79,0.7)" }} /> Crit</span>
          </div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Hotspot Alerts */}
        <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="premium-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-[#F5A623]" />
            <h3 className="font-bold">AI Hotspot Alerts</h3>
          </div>
          <div className="space-y-3">
            {hotspots.map((h, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] hover:border-[var(--primary)]/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{ background: h.risk > 85 ? "rgba(255,77,79,0.1)" : h.risk > 70 ? "rgba(245,166,35,0.1)" : "rgba(0,87,255,0.1)", color: h.risk > 85 ? "#FF4D4F" : h.risk > 70 ? "#F5A623" : "#0057FF" }}>
                    {h.risk}%
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{h.zone}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{h.prediction}</div>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${h.status === "critical" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : h.status === "warning" ? "bg-[#F5A623]/10 text-[#F5A623]" : "bg-[#0057FF]/10 text-[#0057FF]"}`}>
                  {h.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Queue Monitoring */}
        <motion.div {...fadeUp} transition={{ delay: 0.25 }} className="premium-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Queue Monitoring</h3>
            <span className="text-xs text-[var(--text-secondary)]">Wait time (minutes)</span>
          </div>
          <div className="h-[280px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={queueData} layout="vertical">
                  <XAxis type="number" tick={{ fontSize: 10, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                  <Bar dataKey="wait" radius={[0, 6, 6, 0]} barSize={18}>
                    {queueData.map((entry, index) => (
                      <Cell key={index} fill={entry.wait > 10 ? "#FF4D4F" : entry.wait > 6 ? "#F5A623" : "#16C784"} fillOpacity={0.75} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-secondary)]">Loading queue wait times...</div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Zone Table */}
      <motion.div {...fadeUp} transition={{ delay: 0.3 }} className="premium-card p-5">
        <h3 className="font-bold mb-4">All Zones</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-[var(--text-secondary)] border-b border-[var(--border)]">
                <th className="text-left py-2 font-medium">Zone</th>
                <th className="text-left py-2 font-medium">Occupancy</th>
                <th className="text-left py-2 font-medium">Current</th>
                <th className="text-left py-2 font-medium">Capacity</th>
                <th className="text-left py-2 font-medium">Density</th>
                <th className="text-left py-2 font-medium">Risk</th>
              </tr>
            </thead>
            <tbody>
              {crowdZones.map(z => (
                <tr key={z.id} className="border-b border-[var(--border)]/50 hover:bg-[var(--bg)] transition-colors">
                  <td className="py-3"><span className="font-semibold">{z.name}</span></td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 rounded-full bg-[var(--border)] overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${z.occupancy}%`, background: z.occupancy > 90 ? "#FF4D4F" : z.occupancy > 75 ? "#F5A623" : "#16C784" }} />
                      </div>
                      <span className="text-xs font-medium">{z.occupancy}%</span>
                    </div>
                  </td>
                  <td className="py-3 text-[var(--text-secondary)]">{z.current.toLocaleString()}</td>
                  <td className="py-3 text-[var(--text-secondary)]">{z.capacity.toLocaleString()}</td>
                  <td className="py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${z.density === "critical" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : z.density === "high" ? "bg-[#F5A623]/10 text-[#F5A623]" : z.density === "medium" ? "bg-[#0057FF]/10 text-[#0057FF]" : "bg-[#16C784]/10 text-[#16C784]"}`}>{z.density}</span></td>
                  <td className="py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${z.risk === "critical" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : z.risk === "warning" ? "bg-[#F5A623]/10 text-[#F5A623]" : "bg-[#16C784]/10 text-[#16C784]"}`}>{z.risk}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
