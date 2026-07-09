"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Brain, Globe, Sparkles, MapPin, Utensils, Ticket, Heart, Volume2, Mic } from "lucide-react";
import { chatMessages } from "@/lib/mock-data";

const LANGUAGES = ["English", "Spanish", "French", "Arabic", "Hindi", "Portuguese", "German", "Japanese"];
const QUICK_ACTIONS = [
  { icon: MapPin, label: "Find my seat", color: "#0057FF" },
  { icon: Utensils, label: "Nearby food", color: "#16C784" },
  { icon: Ticket, label: "Ticket help", color: "#F5A623" },
  { icon: Heart, label: "Medical help", color: "#FF4D4F" },
];

const AI_RESPONSES: Record<string, string> = {
  "find my seat": "🎫 I can help you find your seat!\n\nPlease share your ticket details or section number, and I'll provide:\n→ Exact location on the stadium map\n→ Best gate to enter from\n→ Walking route with estimated time\n→ Nearby amenities\n\nYou can also scan your ticket QR code for instant navigation.",
  "nearby food": "🍕 Here are the top food options near you:\n\n1. **Taco Express** — 45m away\n   → Wait: ~3 min | ⭐ 4.7 | 🔥 Popular\n\n2. **Fresh & Green** — 40m away\n   → Wait: ~2 min | ⭐ 4.6 | 🌿 Vegan\n\n3. **Stadium Pizza** — 30m away\n   → Wait: ~5 min | ⭐ 4.5\n\n**AI Tip:** Order now — crowd peaks in 10 minutes!",
  "ticket help": "🎟️ I can help with tickets!\n\n• **View your ticket** — Show QR code\n• **Transfer ticket** — Send to another fan\n• **Upgrade seat** — Check VIP availability\n• **Report issue** — Lost or invalid ticket\n\nWhat would you like to do?",
  "medical help": "🚨 **Medical assistance is being notified.**\n\n📍 Your nearest medical station: **Station M2** (60m away)\n⏱️ Estimated response time: **2 minutes**\n📞 Emergency hotline: **+1-800-STADIUM**\n\n**While waiting:**\n→ Stay calm and seated\n→ A volunteer will reach you shortly\n→ AED location: 30m (Concourse N, Pillar 4)\n\nIs this an emergency or non-urgent request?",
};

export default function AIAssistant() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState("English");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: "user" as const, content: text, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const fetchResponse = async () => {
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, language })
        });
        const json = await res.json();
        if (json.status === "success") {
          const aiMsg = { id: Date.now() + 1, role: "assistant" as const, content: json.message, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
          setMessages(prev => [...prev, aiMsg]);
        }
      } catch (err) {
        console.error("AI assistant fetch failed", err);
      } finally {
        setIsTyping(false);
      }
    };
    
    // Simulate natural AI thinking delay
    setTimeout(fetchResponse, 1000);
  };

  return (
    <div className="h-[calc(100vh-7rem)] flex gap-5">
      {/* Main Chat */}
      <div className="flex-1 flex flex-col premium-card overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#00C2FF] flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-base">StadiumIQ AI Assistant</h2>
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="status-dot status-dot-live" /> Online • Multilingual GenAI
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-sm">
              <Globe className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
              <select value={language} onChange={e => setLanguage(e.target.value)} className="bg-transparent text-sm font-medium outline-none cursor-pointer">
                {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i < chatMessages.length ? 0 : 0.1 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={msg.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}>
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-1.5 mb-2">
                    <Sparkles className="w-3 h-3 text-[#0057FF]" />
                    <span className="text-[10px] font-semibold text-[#0057FF]">StadiumIQ AI</span>
                  </div>
                )}
                <div className="text-sm whitespace-pre-line leading-relaxed">{msg.content}</div>
                <div className={`text-[10px] mt-2 ${msg.role === "user" ? "text-white/60" : "text-[var(--text-secondary)]"}`}>{msg.timestamp}</div>
              </div>
            </motion.div>
          ))}
          <AnimatePresence>
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-start">
                <div className="chat-bubble-ai">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-[#0057FF]" />
                    <span className="text-[10px] font-semibold text-[#0057FF]">StadiumIQ AI</span>
                  </div>
                  <div className="flex gap-1 mt-2">
                    {[0, 1, 2].map(i => (
                      <motion.div key={i} className="w-2 h-2 rounded-full bg-[#0057FF]/40"
                        animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }} />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-5 py-2 flex gap-2 overflow-x-auto">
          {QUICK_ACTIONS.map(action => (
            <button key={action.label} onClick={() => sendMessage(action.label)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--bg)] border border-[var(--border)] hover:border-[#0057FF]/30 transition-all whitespace-nowrap">
              <action.icon className="w-3 h-3" style={{ color: action.color }} />
              {action.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-[var(--border)]">
          <form onSubmit={e => { e.preventDefault(); sendMessage(input); }} className="flex items-center gap-3">
            <button type="button" aria-label="Voice input" className="p-2.5 rounded-xl hover:bg-[var(--bg)] transition-colors">
              <Mic className="w-4.5 h-4.5 text-[var(--text-secondary)]" />
            </button>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder={`Ask anything in ${language}...`}
              className="flex-1 bg-[var(--bg)] rounded-xl px-4 py-3 text-sm outline-none border border-[var(--border)] focus:border-[#0057FF]/30 transition-colors" />
            <button type="submit" disabled={!input.trim()} aria-label="Send message"
              className="p-3 rounded-xl bg-gradient-to-br from-[#0057FF] to-[#0046CC] text-white disabled:opacity-40 transition-all hover:shadow-lg hover:shadow-[#0057FF]/20">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Side Panel (hidden on small) */}
      <div className="hidden xl:block w-[280px] space-y-4">
        <div className="premium-card p-4">
          <h3 className="font-bold text-sm mb-3">AI Capabilities</h3>
          <div className="space-y-2.5">
            {[
              { label: "Navigation & Wayfinding", icon: MapPin },
              { label: "Food & Merchandise", icon: Utensils },
              { label: "Match Information", icon: Sparkles },
              { label: "Emergency Assistance", icon: Heart },
              { label: "Voice Navigation", icon: Volume2 },
              { label: "8 Languages", icon: Globe },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                <item.icon className="w-3.5 h-3.5 text-[#0057FF]" />
                {item.label}
              </div>
            ))}
          </div>
        </div>
        <div className="premium-card p-4">
          <h3 className="font-bold text-sm mb-2">Session Stats</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Messages</span><span className="font-semibold">{messages.length}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Avg Response</span><span className="font-semibold">0.8s</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Language</span><span className="font-semibold">{language}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Satisfaction</span><span className="font-semibold text-[#16C784]">98%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
