import { describe, it, expect, vi, beforeAll } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AIAssistant from "./page";

// Mock HTMLElement.prototype.scrollIntoView directly in the test file scope
beforeAll(() => {
  window.HTMLElement.prototype.scrollIntoView = vi.fn();
});

// Mock framer-motion to avoid JSDOM animation issues
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>
}));

describe("AIAssistant page component", () => {
  it("renders assistant header and input form", () => {
    render(<AIAssistant />);
    expect(screen.getByRole("heading", { name: /StadiumIQ AI Assistant/ })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Ask anything in English/)).toBeInTheDocument();
  });

  it("adds a message when user submits query", () => {
    render(<AIAssistant />);
    const input = screen.getByPlaceholderText(/Ask anything in English/);
    const sendButton = screen.getByRole("button", { name: "Send message" });

    fireEvent.change(input, { target: { value: "Where is food?" } });
    fireEvent.click(sendButton);

    // User message should show up immediately
    expect(screen.getByText("Where is food?")).toBeInTheDocument();
  });
});
