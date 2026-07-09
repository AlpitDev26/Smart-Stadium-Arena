import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock HTMLElement.prototype.scrollIntoView immediately
if (typeof window !== "undefined") {
  window.HTMLElement.prototype.scrollIntoView = vi.fn();
}

// Mock matchMedia for components using Framer Motion / responsive hooks in testing
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock ResizeObserver
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}
window.ResizeObserver = ResizeObserverMock;

import React from "react";

// Global Mock for Recharts components in testing
vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }: any) => React.createElement("div", null, children),
  LineChart: ({ children }: any) => React.createElement("div", null, children),
  Line: () => React.createElement("div"),
  BarChart: ({ children }: any) => React.createElement("div", null, children),
  Bar: () => React.createElement("div"),
  AreaChart: ({ children }: any) => React.createElement("div", null, children),
  Area: () => React.createElement("div"),
  PieChart: ({ children }: any) => React.createElement("div", null, children),
  Pie: () => React.createElement("div"),
  XAxis: () => React.createElement("div"),
  YAxis: () => React.createElement("div"),
  CartesianGrid: () => React.createElement("div"),
  Tooltip: () => React.createElement("div"),
  Legend: () => React.createElement("div"),
  Cell: () => React.createElement("div"),
}));

// Mock global fetch to handle relative URLs safely in JSDOM tests
global.fetch = vi.fn().mockImplementation((url: string) => {
  if (url.includes("/api/telemetry")) {
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ status: "success", data: { occupancyRate: 95.1 } }),
    });
  }
  if (url.includes("/api/assistant")) {
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ status: "success", message: "Mocked AI Response" }),
    });
  }
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve({}),
  });
});

// Mock HTML scrollIntoView for chat/scrolling modules in tests
window.HTMLElement.prototype.scrollIntoView = vi.fn();
