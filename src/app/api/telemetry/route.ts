import { NextResponse } from "next/server";
import { stadiumStats, occupancyTimeline } from "@/lib/mock-data";

export async function GET() {
  // Simulate live sensor reading fluctuations
  const fluctuation = (Math.random() - 0.5) * 500;
  const currentOccupancy = Math.max(0, Math.min(stadiumStats.totalCapacity, Math.round(stadiumStats.currentOccupancy + fluctuation)));
  const occupancyRate = +((currentOccupancy / stadiumStats.totalCapacity) * 100).toFixed(1);

  return NextResponse.json({
    status: "success",
    timestamp: new Date().toISOString(),
    data: {
      ...stadiumStats,
      currentOccupancy,
      occupancyRate,
      occupancyTimeline: [
        ...occupancyTimeline.slice(1),
        { time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), value: occupancyRate }
      ]
    }
  });
}
