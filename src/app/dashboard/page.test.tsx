import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CommandCenter from "./page";

// Mock framer-motion to avoid JSDOM animation issues
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>
}));

describe("CommandCenter Dashboard Page", () => {
  it("renders match status and key KPI widgets", async () => {
    render(<CommandCenter />);
    
    // Check match header after client mounting
    expect(await screen.findByText("USA")).toBeInTheDocument();
    expect(await screen.findByText("GER")).toBeInTheDocument();
    
    // Check live telemetry labels
    expect(await screen.findByText("Active Gates")).toBeInTheDocument();
    expect(await screen.findByText("Fan Score")).toBeInTheDocument();
    expect(await screen.findByText("Tickets Sold")).toBeInTheDocument();
  });
});
