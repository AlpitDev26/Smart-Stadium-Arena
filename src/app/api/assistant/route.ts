import { NextResponse } from "next/server";

const AI_RESPONSES: Record<string, string> = {
  "find my seat": "🎫 I can help you find your seat!\n\nPlease share your ticket details or section number, and I'll provide:\n→ Exact location on the stadium map\n→ Best gate to enter from\n→ Walking route with estimated time\n→ Nearby amenities\n\nYou can also scan your ticket QR code for instant navigation.",
  "nearby food": "🍕 Here are the top food options near you:\n\n1. **Taco Express** — 45m away\n   → Wait: ~3 min | ⭐ 4.7 | 🔥 Popular\n\n2. **Fresh & Green** — 40m away\n   → Wait: ~2 min | ⭐ 4.6 | 🌿 Vegan\n\n3. **Stadium Pizza** — 30m away\n   → Wait: ~5 min | ⭐ 4.5\n\n**AI Tip:** Order now — crowd peaks in 10 minutes!",
  "ticket help": "🎟️ I can help with tickets!\n\n• **View your ticket** — Show QR code\n• **Transfer ticket** — Send to another fan\n• **Upgrade seat** — Check VIP availability\n• **Report issue** — Lost or invalid ticket\n\nWhat would you like to do?",
  "medical help": "🚨 **Medical assistance is being notified.**\n\n📍 Your nearest medical station: **Station M2** (60m away)\n⏱️ Estimated response time: **2 minutes**\n📞 Emergency hotline: **+1-800-STADIUM**\n\n**While waiting:**\n→ Stay calm and seated\n→ A volunteer will reach you shortly\n→ AED location: 30m (Concourse N, Pillar 4)\n\nIs this an emergency or non-urgent request?",
};

function sanitize(str: string): string {
  return str.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, language = "English" } = body;

    if (!message) {
      return NextResponse.json({ status: "error", message: "Message query is required" }, { status: 400 });
    }

    const sanitizedMsg = sanitize(message);
    const sanitizedLang = sanitize(language);
    const cleanedMsg = sanitizedMsg.toLowerCase().trim();
    const matchedKey = Object.keys(AI_RESPONSES).find(key => cleanedMsg.includes(key));
    
    let reply = matchedKey 
      ? AI_RESPONSES[matchedKey]
      : `I understand you are asking about "${sanitizedMsg}" in ${sanitizedLang}.\n\nAs the StadiumIQ AI Agent, I can support you with:\n→ Interactive navigation guides\n→ Accessibility paths & updates\n→ Fan concession queues\n→ Security notifications & reports\n\nCould you clarify with more details?`;

    // Simple localization prefix simulation
    if (sanitizedLang !== "English") {
      reply = `[Translated to ${sanitizedLang}] ${reply}`;
    }

    return NextResponse.json({
      status: "success",
      timestamp: new Date().toISOString(),
      message: reply
    });
  } catch (error) {
    return NextResponse.json({ status: "error", message: "Invalid payload format" }, { status: 500 });
  }
}
