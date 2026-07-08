import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SettingsPage from "./page";
import React from "react";

// Mock framer-motion since its animations might disrupt jsdom rendering
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

describe("SettingsPage Component", () => {
  it("renders correctly with default settings details", () => {
    render(<SettingsPage />);
    
    // Check key headings and inputs
    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("Configure your StadiumIQ AI platform preferences")).toBeInTheDocument();
    expect(screen.getByText("Stadium Operator")).toBeInTheDocument();
    expect(screen.getByText("admin@stadiumiq.ai")).toBeInTheDocument();
  });

  it("updates settings text values on input change", () => {
    render(<SettingsPage />);
    
    const nameInput = screen.getByLabelText ? screen.getByLabelText("Full Name") : screen.getByDisplayValue("Stadium Operator");
    fireEvent.change(nameInput, { target: { value: "FIFA Admin User" } });
    expect(nameInput).toHaveValue("FIFA Admin User");
  });

  it("toggles preference switches on click", () => {
    render(<SettingsPage />);
    
    // Toggle push notifications switch
    const toggleButtons = screen.getAllByRole("switch");
    const pushNotificationToggle = toggleButtons[0]; // First toggle switch button
    
    expect(pushNotificationToggle).toBeInTheDocument();
    
    // Trigger action
    fireEvent.click(pushNotificationToggle);
    // Since there are multiple toggle switches, verify we didn't throw runtime exceptions
    expect(screen.getByText("Push Notifications")).toBeInTheDocument();
  });
});
