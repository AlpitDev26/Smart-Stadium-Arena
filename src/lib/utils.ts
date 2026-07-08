import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toLocaleString();
}

export function formatPercentage(num: number): string {
  return num.toFixed(1) + "%";
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "critical": return "text-danger bg-danger/10 border-danger/20";
    case "warning": return "text-warning-500 bg-warning-50 border-warning-500/20";
    case "normal": return "text-success bg-success-50 border-success/20";
    case "info": return "text-primary bg-primary-50 border-primary/20";
    default: return "text-surface-600 bg-surface-100 border-surface-300";
  }
}

export function getRandomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateTimeLabels(count: number): string[] {
  const labels: string[] = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60 * 1000);
    labels.push(time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }
  return labels;
}
