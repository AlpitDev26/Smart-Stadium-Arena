import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import VolunteerOps from "./page";

// Mock framer-motion to avoid JSDOM animation issues
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>
}));

describe("VolunteerOps Dashboard Page", () => {
  it("renders the volunteer dashboard and displays stats", () => {
    render(<VolunteerOps />);
    
    // Check that header elements exist
    expect(screen.getByText("Volunteer Operations")).toBeInTheDocument();
    
    // Check initial dispatch button
    expect(screen.getByRole("button", { name: "Add new volunteer task" })).toBeInTheDocument();
  });

  it("can toggle task dispatch form drawer and create new task", () => {
    render(<VolunteerOps />);
    
    const dispatchButton = screen.getByRole("button", { name: "Add new volunteer task" });
    fireEvent.click(dispatchButton);
    
    // Check form fields are visible
    expect(screen.getByLabelText("Task Title")).toBeInTheDocument();
    expect(screen.getByLabelText("Location")).toBeInTheDocument();
    expect(screen.getByLabelText("Priority")).toBeInTheDocument();
    
    // Type in values
    fireEvent.change(screen.getByLabelText("Task Title"), { target: { value: "Direct VIP flow" } });
    fireEvent.change(screen.getByLabelText("Location"), { target: { value: "VIP West Gate" } });
    fireEvent.change(screen.getByLabelText("Priority"), { target: { value: "high" } });
    
    // Submit form
    const submitButton = screen.getByRole("button", { name: "Confirm Dispatch" });
    fireEvent.click(submitButton);
    
    // Confirm new task is on the task board
    expect(screen.getByText("Direct VIP flow")).toBeInTheDocument();
  });

  it("can toggle status of an existing task on click", () => {
    render(<VolunteerOps />);
    
    // Get task toggle status buttons
    const initialButtons = screen.getAllByRole("button", { name: "Toggle task status" });
    expect(initialButtons.length).toBeGreaterThan(0);
    
    // Click first toggle status button
    const firstButton = initialButtons[0];
    const initialText = firstButton.textContent?.trim();
    
    fireEvent.click(firstButton);
    
    // Verify status has updated
    const updatedText = firstButton.textContent?.trim();
    expect(updatedText).not.toBe(initialText);
  });
});
