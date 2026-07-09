"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users, Shield, Heart, Zap, AlertTriangle, CheckCircle2, Info,
  TrendingUp, TrendingDown, Cloud, Thermometer, Droplets, Clock,
  Brain, ChevronRight, Activity, Eye, MapPin, Radio, BarChart3
} from "lucide-react";
import { stadiumStats, crowdZones, aiRecommendations, occupancyTimeline, securityIncidents } from "@/lib/mock-data";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";

const fadeUp = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } };

function StatCard({ icon: Icon, label, value, unit, trend, trendDir, color, delay = 0 }: {
  icon: React.ElementType; label: string; value: string | number; unit?: string;
  trend?: string; trendDir?: "up" | "down"; color: string; delay?: number;
}) {
  return (
    <motion.div {...fadeUp} transition={{ delay }} className="premium-card p-5">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}12` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {trend && (
          <span className={`flex items-center gap-0.5 text-xs font-semibold ${trendDir === "up" ? "text-[#16C784]" : "text-[#FF4D4F]"}`}>
            {trendDir === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </span>
        )}
      </div>
      <div className="mt-3">
        <div className="stat-value" style={{ color }}>{value}<span className="text-base font-medium text-[var(--text-secondary)] ml-1">{unit}</span></div>
        <div className="text-sm text-[var(--text-secondary)] mt-1 font-medium">{label}</div>
      </div>
    </motion.div>
  );
}

function OccupancyGauge({ value }: { value: number }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const color = value > 90 ? "#FF4D4F" : value > 75 ? "#F5A623" : "#16C784";
  return (
    <div className="relative flex items-center justify-center">
      <svg width="150" height="150" className="progress-ring">
        <circle cx="75" cy="75" r={radius} fill="none" stroke="var(--border)" strokeWidth="10" />
        <circle cx="75" cy="75" r={radius} fill="none" stroke={color} strokeWidth="10"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)" }} />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-extrabold" style={{ color }}>{value}%</div>
        <div className="text-xs text-[var(--text-secondary)]">Occupancy</div>
      </div>
    </div>
  );
}

function RecommendationCard({ rec, i }: { rec: typeof aiRecommendations[0]; i: number }) {
  const typeConfig = {
    critical: { icon: AlertTriangle, color: "#FF4D4F", bg: "rgba(255,77,79,0.06)", border: "rgba(255,77,79,0.15)" },
    warning: { icon: AlertTriangle, color: "#F5A623", bg: "rgba(245,166,35,0.06)", border: "rgba(245,166,35,0.15)" },
    info: { icon: Info, color: "#0057FF", bg: "rgba(0,87,255,0.06)", border: "rgba(0,87,255,0.15)" },
    success: { icon: CheckCircle2, color: "#16C784", bg: "rgba(22,199,132,0.06)", border: "rgba(22,199,132,0.15)" },
  };
  const config = typeConfig[rec.type];
  const Icon = config.icon;
  return (
    <motion.div {...fadeUp} transition={{ delay: i * 0.08 }}
      className="p-4 rounded-xl border transition-all hover:shadow-md cursor-pointer"
      style={{ background: config.bg, borderColor: config.border }}>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${config.color}15` }}>
          <Icon className="w-4 h-4" style={{ color: config.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold truncate">{rec.title}</h4>
            <span className="text-[10px] text-[var(--text-secondary)] whitespace-nowrap">{rec.timestamp}</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">{rec.description}</p>
          <div className="flex items-center justify-between mt-2.5">
            <span className="ai-chip !text-[10px] !py-0.5">{rec.module}</span>
            <button className="text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: config.color }}>
              {rec.action} <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CommandCenter() {
  const [liveOccupancy, setLiveOccupancy] = useState(stadiumStats.occupancyRate);
  const [time, setTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchTelemetry = async () => {
      try {
        const res = await fetch("/api/telemetry");
        const json = await res.json();
        if (json.status === "success") {
          setLiveOccupancy(json.data.occupancyRate);
        }
      } catch (err) {
        console.error("Telemetry fetch failed", err);
      }
    };
    fetchTelemetry();
    const t = setInterval(fetchTelemetry, 3000);
    const ct = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    setTime(new Date().toLocaleTimeString());
    return () => { clearInterval(t); clearInterval(ct); };
  }, []);

  const heatmapData = crowdZones.map(z => ({ name: z.id, value: z.occupancy }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-extrabold tracking-tight font-sans">AI Command Center</h1>
            <span className="live-indicator">LIVE</span>
          </div>
          <p className="text-sm text-[var(--text-secondary)]">
            Real-time stadium intelligence • {time || "--:--:--"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[var(--card)] border border-[var(--border)] text-sm">
            <Cloud className="w-4 h-4 text-[#00C2FF]" aria-hidden="true" />
            <span className="font-medium">{stadiumStats.weatherCondition}</span>
            <span className="text-[var(--text-secondary)]">|</span>
            <Thermometer className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
            <span className="font-medium">{stadiumStats.temperature}°C</span>
            <span className="text-[var(--text-secondary)]">|</span>
            <Droplets className="w-4 h-4 text-[#0057FF]" aria-hidden="true" />
            <span className="font-medium">{stadiumStats.humidity}%</span>
          </div>
        </div>
      </div>

      {/* Match Bar */}
      <motion.div {...fadeUp} className="premium-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#0057FF] flex items-center justify-center text-white text-xs font-bold" aria-label={`${stadiumStats.homeTeam} Team Logo`} role="img">{stadiumStats.homeTeam.slice(0,3).toUpperCase()}</div>
            <div className="text-center">
              <div className="text-2xl font-extrabold tracking-tight">{stadiumStats.homeScore} — {stadiumStats.awayScore}</div>
              <div className="text-xs text-[var(--text-secondary)] font-medium">{stadiumStats.matchPhase}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#D2143A] flex items-center justify-center text-white text-xs font-bold" aria-label={`${stadiumStats.awayTeam} Team Logo`} role="img">{stadiumStats.awayTeam.slice(0,3).toUpperCase()}</div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="text-center">
              <div className="font-bold">{stadiumStats.ticketsSold.toLocaleString()}</div>
              <div className="text-xs text-[var(--text-secondary)]">Tickets Sold</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-[#16C784]">{stadiumStats.fanSatisfaction}%</div>
              <div className="text-xs text-[var(--text-secondary)]">Fan Score</div>
            </div>
            <div className="text-center">
              <div className="font-bold">{stadiumStats.activeGates}/{stadiumStats.totalGates}</div>
              <div className="text-xs text-[var(--text-secondary)]">Active Gates</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-[#F5A623]">{stadiumStats.activeIncidents}</div>
              <div className="text-xs text-[var(--text-secondary)]">Active Alerts</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Current Occupancy" value={liveOccupancy} unit="%" trend="+2.1%" trendDir="up" color="#0057FF" delay={0} />
        <StatCard icon={Shield} label="Security Score" value="91" unit="/100" trend="-3" trendDir="down" color="#F5A623" delay={0.05} />
        <StatCard icon={Heart} label="Medical Response" value="2.4" unit="min" trend="-0.8m" trendDir="up" color="#16C784" delay={0.1} />
        <StatCard icon={Clock} label="Avg Queue Wait" value="4.2" unit="min" trend="-34%" trendDir="up" color="#00C2FF" delay={0.15} />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Occupancy Chart — Spans 2 cols */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="lg:col-span-2 premium-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold">Occupancy Timeline</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">Stadium fill rate over time</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#0057FF]" /> Actual</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#00C2FF]" /> Target</span>
            </div>
          </div>
          <div className="h-[240px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={occupancyTimeline}>
                  <defs>
                    <linearGradient id="occGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0057FF" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#0057FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }} />
                  <Area type="monotone" dataKey="value" stroke="#0057FF" strokeWidth={2.5} fill="url(#occGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-secondary)]">Loading timeline chart...</div>
            )}
          </div>
        </motion.div>

        {/* Occupancy Gauge */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }} className="premium-card p-5 flex flex-col items-center justify-center">
          <h3 className="font-bold mb-1">Live Occupancy</h3>
          <p className="text-xs text-[var(--text-secondary)] mb-4">{stadiumStats.currentOccupancy.toLocaleString()} / {stadiumStats.totalCapacity.toLocaleString()}</p>
          <OccupancyGauge value={Math.round(liveOccupancy)} />
          <div className="grid grid-cols-3 gap-4 mt-6 w-full">
            {[
              { label: "Volunteers", value: stadiumStats.activeVolunteers, icon: Radio },
              { label: "Security", value: stadiumStats.activeSecurity, icon: Shield },
              { label: "Medical", value: stadiumStats.medicalStaff, icon: Heart },
            ].map(item => (
              <div key={item.label} className="text-center">
                <item.icon className="w-4 h-4 mx-auto text-[var(--text-secondary)] mb-1" />
                <div className="text-lg font-bold">{item.value}</div>
                <div className="text-[10px] text-[var(--text-secondary)]">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* AI Recommendations + Zone Heatmap */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* AI Recommendations */}
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-[#0057FF]" />
            <h3 className="font-bold">AI Recommendations</h3>
            <span className="ai-chip !text-[10px]">Live</span>
          </div>
          <div className="space-y-3">
            {aiRecommendations.map((rec, i) => (
              <RecommendationCard key={rec.id} rec={rec} i={i} />
            ))}
          </div>
        </div>

        {/* Zone Heatmap */}
        <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="lg:col-span-2 premium-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold">Zone Density</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">Real-time crowd distribution</p>
            </div>
            <Eye className="w-4 h-4 text-[var(--text-secondary)]" />
          </div>
          <div className="h-[280px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={heatmapData} layout="vertical" barCategoryGap="20%">
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} axisLine={false} tickLine={false} width={55} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
                    {heatmapData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 90 ? "#FF4D4F" : entry.value > 80 ? "#F5A623" : entry.value > 65 ? "#0057FF" : "#16C784"} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-secondary)]">Loading zone heatmap...</div>
            )}
          </div>
          <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-[var(--text-secondary)]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#16C784]" /> Normal</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#0057FF]" /> Elevated</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#F5A623]" /> High</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FF4D4F]" /> Critical</span>
          </div>
        </motion.div>
      </div>

      {/* Recent Incidents */}
      <motion.div {...fadeUp} transition={{ delay: 0.25 }} className="premium-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#F5A623]" />
            <h3 className="font-bold">Active Incidents</h3>
          </div>
          <button className="text-xs font-semibold text-[#0057FF] flex items-center gap-1 hover:gap-2 transition-all">
            View All <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-[var(--text-secondary)] border-b border-[var(--border)]">
                <th className="text-left py-2 font-medium">Type</th>
                <th className="text-left py-2 font-medium">Location</th>
                <th className="text-left py-2 font-medium">Severity</th>
                <th className="text-left py-2 font-medium">Status</th>
                <th className="text-left py-2 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {securityIncidents.slice(0, 4).map(inc => (
                <tr key={inc.id} className="border-b border-[var(--border)]/50 hover:bg-[var(--bg)] transition-colors">
                  <td className="py-3 font-medium capitalize">{inc.type.replace(/_/g, " ")}</td>
                  <td className="py-3 text-[var(--text-secondary)]">{inc.location}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${inc.severity === "high" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : inc.severity === "medium" ? "bg-[#F5A623]/10 text-[#F5A623]" : "bg-[#16C784]/10 text-[#16C784]"}`}>
                      {inc.severity}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${inc.status === "active" ? "bg-[#FF4D4F]/10 text-[#FF4D4F]" : inc.status === "resolved" ? "bg-[#16C784]/10 text-[#16C784]" : "bg-[#F5A623]/10 text-[#F5A623]"}`}>
                      {inc.status}
                    </span>
                  </td>
                  <td className="py-3 text-[var(--text-secondary)]">{inc.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
