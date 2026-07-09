import { NextResponse } from "next/server";
import { securityIncidents } from "@/lib/mock-data";

// In-memory store for newly reported incidents during session runtime
let sessionIncidents = [...securityIncidents];

export async function GET() {
  return NextResponse.json({
    status: "success",
    timestamp: new Date().toISOString(),
    data: sessionIncidents
  });
}

function sanitize(str: string): string {
  return str.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, location, severity, description } = body;

    if (!type || !location || !severity || !description) {
      return NextResponse.json({ status: "error", message: "Missing required fields" }, { status: 400 });
    }

    const newIncident = {
      id: Date.now(),
      type: sanitize(type),
      location: sanitize(location),
      severity: sanitize(severity),
      description: sanitize(description),
      status: "active",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    sessionIncidents = [newIncident, ...sessionIncidents];

    return NextResponse.json({
      status: "success",
      message: "Incident reported successfully and dispatched to emergency services",
      data: newIncident
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: "error", message: "Invalid request payload" }, { status: 500 });
  }
}
