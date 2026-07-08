"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { stadiumStats } from "@/lib/mock-data";
import {
  Zap, Monitor, Brain, MapPin, Users, Truck, Accessibility,
  Radio, Heart, Shield, Leaf, BarChart3, Sparkles, Settings,
  Bell, Search, ChevronLeft, Menu, Sun, Moon, User
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { icon: Monitor, label: "Command Center", href: "/dashboard" },
  { icon: Brain, label: "AI Assistant", href: "/dashboard/assistant" },
  { icon: MapPin, label: "Navigation", href: "/dashboard/navigation" },
  { icon: Users, label: "Crowd Intelligence", href: "/dashboard/crowd" },
  { icon: Truck, label: "Transportation", href: "/dashboard/transport" },
  { icon: Accessibility, label: "Accessibility", href: "/dashboard/accessibility" },
  { icon: Radio, label: "Volunteer Ops", href: "/dashboard/volunteers" },
  { icon: Heart, label: "Medical AI", href: "/dashboard/medical" },
  { icon: Shield, label: "Security AI", href: "/dashboard/security" },
  { icon: Leaf, label: "Sustainability", href: "/dashboard/sustainability" },
  { icon: BarChart3, label: "Operations", href: "/dashboard/operations" },
  { icon: Sparkles, label: "Executive AI", href: "/dashboard/executive" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  const toggleDark = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={`min-h-screen bg-[var(--bg)] flex ${darkMode ? "dark" : ""}`}>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full z-50 bg-white dark:bg-[#141927] border-r border-[var(--border)] transition-all duration-300 flex flex-col
        ${collapsed ? "w-[72px]" : "w-[260px]"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-[var(--border)] gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center flex-shrink-0">
            <Zap className="w-4.5 h-4.5 text-white" />
          </div>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
              <span className="text-base font-bold tracking-tight whitespace-nowrap">Stadium<span className="gradient-text">IQ</span></span>
              <div className="text-[10px] text-[var(--text-secondary)] font-medium -mt-0.5">AI Platform</div>
            </motion.div>
          )}
        </div>

        {/* Match Info */}
        {!collapsed && (
          <div className="mx-3 mt-3 p-3 rounded-xl bg-gradient-to-br from-[#0057FF]/5 to-[#00C2FF]/5 border border-[#0057FF]/10">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
              <span>LIVE MATCH</span>
              <span className="live-indicator !text-[9px] !py-0.5 !px-1.5">LIVE</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm font-bold">{stadiumStats.homeTeam}</span>
              <span className="text-lg font-extrabold gradient-text">{stadiumStats.homeScore} — {stadiumStats.awayScore}</span>
              <span className="text-sm font-bold">{stadiumStats.awayTeam}</span>
            </div>
            <div className="text-center text-[10px] text-[var(--text-secondary)] mt-1">{stadiumStats.matchPhase}</div>
          </div>
        )}

        {/* Nav Items */}
        <nav aria-label="Main Navigation" className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`sidebar-item ${isActive ? "active" : ""} ${collapsed ? "justify-center !px-3" : ""}`}
                title={collapsed ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                <item.icon className="w-[18px] h-[18px] flex-shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-2 border-t border-[var(--border)]">
          <Link href="/dashboard/settings" aria-current={pathname === "/dashboard/settings" ? "page" : undefined} className={`sidebar-item ${collapsed ? "justify-center !px-3" : ""}`}>
            <Settings className="w-[18px] h-[18px]" aria-hidden="true" />
            {!collapsed && <span>Settings</span>}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`sidebar-item w-full ${collapsed ? "justify-center !px-3" : ""} hidden lg:flex`}
          >
            <ChevronLeft className={`w-[18px] h-[18px] transition-transform ${collapsed ? "rotate-180" : ""}`} aria-hidden="true" />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${collapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"}`}>
        {/* Top Bar */}
        <header className="h-16 sticky top-0 z-30 bg-white/80 dark:bg-[#141927]/80 backdrop-blur-xl border-b border-[var(--border)] flex items-center justify-between px-4 md:px-6 gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} aria-label="Open sidebar menu" className="lg:hidden p-2 hover:bg-[var(--border)]/50 rounded-lg transition-colors">
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-[var(--bg)] rounded-xl px-4 py-2 border border-[var(--border)] w-[320px]">
              <Search className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
              <input type="text" placeholder="Search modules, commands, data..." aria-label="Search modules and commands" className="bg-transparent text-sm outline-none w-full placeholder:text-[var(--text-secondary)]" />
              <kbd className="text-[10px] text-[var(--text-secondary)] bg-white dark:bg-[var(--card)] px-1.5 py-0.5 rounded border border-[var(--border)] font-mono" aria-hidden="true">⌘K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleDark} aria-label="Toggle theme" className="p-2.5 hover:bg-[var(--border)]/50 rounded-xl transition-colors">
              {darkMode ? <Sun className="w-4.5 h-4.5" aria-hidden="true" /> : <Moon className="w-4.5 h-4.5" aria-hidden="true" />}
            </button>
            <button aria-label="View notifications" className="p-2.5 hover:bg-[var(--border)]/50 rounded-xl transition-colors relative">
              <Bell className="w-4.5 h-4.5" aria-hidden="true" />
              <span className="notification-badge" aria-label="3 new notifications">3</span>
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center ml-1" aria-label="User Profile" role="img">
              <User className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
