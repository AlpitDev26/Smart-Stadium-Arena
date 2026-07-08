"use client";

import { motion } from "framer-motion";
import { Leaf, Zap, Droplets, Trash2, Wind, Sun, Brain, TrendingDown, Target, Recycle } from "lucide-react";
import { sustainabilityData } from "@/lib/mock-data";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

const energyTimeline = [
  { time: "08:00", usage: 2.1 }, { time: "10:00", usage: 3.4 }, { time: "12:00", usage: 4.8 },
  { time: "14:00", usage: 5.2 }, { time: "16:00", usage: 4.2 }, { time: "17:00", usage: 4.0 },
];

export default function Sustainability() {
  const { energyUsage, waterUsage, wasteCollected, carbonFootprint, solarGeneration, greenScore, recommendations } = sustainabilityData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight mb-1">Sustainability Intelligence</h1>
        <p className="text-sm text-[var(--text-secondary)]">AI-optimized energy, water, waste & carbon footprint management</p>
      </div>

      {/* Green Score */}
      <motion.div {...fadeUp} className="premium-card p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg viewBox="0 0 36 36" className="w-full h-full progress-ring">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--border)" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#16C784" strokeWidth="3" strokeLinecap="round"
              strokeDasharray={`${greenScore} ${100 - greenScore}`} strokeDashoffset="25" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-extrabold text-[#16C784]">{greenScore}</span>
            <span className="text-[10px] text-[var(--text-secondary)]">/100</span>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold">Green Score: <span className="text-[#16C784]">Excellent</span></h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">AI-optimized operations have reduced energy consumption by 18% and carbon emissions by 22% compared to baseline targets.</p>
        </div>
      </motion.div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { icon: Zap, label: "Energy", value: `${energyUsage.current}`, unit: energyUsage.unit, change: `${energyUsage.change}%`, color: "#F5A623" },
          { icon: Droplets, label: "Water", value: `${(waterUsage.current / 1000).toFixed(1)}K`, unit: waterUsage.unit, change: `${waterUsage.change}%`, color: "#0057FF" },
          { icon: Trash2, label: "Waste", value: `${wasteCollected.current}`, unit: wasteCollected.unit, change: `${wasteCollected.recycled}% recycled`, color: "#8B5CF6" },
          { icon: Wind, label: "Carbon", value: `${carbonFootprint.current}`, unit: carbonFootprint.unit, change: `${carbonFootprint.change}%`, color: "#FF4D4F" },
          { icon: Sun, label: "Solar", value: `${solarGeneration.current}`, unit: solarGeneration.unit, change: `${solarGeneration.contribution}% contrib.`, color: "#16C784" },
        ].map((m, i) => (
          <motion.div key={m.label} {...fadeUp} transition={{ delay: i * 0.05 }} className="premium-card p-4">
            <m.icon className="w-5 h-5 mb-2" style={{ color: m.color }} />
            <div className="text-xl font-extrabold">{m.value}<span className="text-xs font-medium text-[var(--text-secondary)] ml-1">{m.unit}</span></div>
            <div className="text-xs text-[var(--text-secondary)]">{m.label}</div>
            <span className="text-[10px] font-semibold text-[#16C784] mt-1 block">{m.change}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Energy Chart */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:col-span-2 premium-card p-5">
          <h3 className="font-bold mb-1">Energy Consumption</h3>
          <p className="text-xs text-[var(--text-secondary)] mb-4">AI-optimized power management throughout the day</p>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyTimeline}>
                <defs>
                  <linearGradient id="enGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16C784" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#16C784" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                <Area type="monotone" dataKey="usage" stroke="#16C784" strokeWidth={2.5} fill="url(#enGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-[#16C784]" />
            <h3 className="font-bold">AI Suggestions</h3>
          </div>
          <div className="space-y-3">
            {recommendations.map((r, i) => (
              <div key={i} className="p-3 rounded-xl border border-[#16C784]/15 bg-[#16C784]/5">
                <div className="flex items-start gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[#16C784] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[var(--text-secondary)]">{r}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
