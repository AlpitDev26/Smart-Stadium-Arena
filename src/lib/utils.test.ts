import { describe, it, expect } from "vitest";
import { cn, formatNumber, formatPercentage, getStatusColor, getRandomInRange, generateTimeLabels } from "./utils";

describe("Utility Functions", () => {
  describe("cn", () => {
    it("should merge tailwind classes properly", () => {
      expect(cn("px-2 py-1", "py-2")).toBe("px-2 py-2");
    });
  });

  describe("formatNumber", () => {
    it("should format millions correctly", () => {
      expect(formatNumber(2400000)).toBe("2.4M");
    });

    it("should format thousands correctly", () => {
      expect(formatNumber(1500)).toBe("1.5K");
    });

    it("should format smaller numbers correctly", () => {
      expect(formatNumber(350)).toBe("350");
    });
  });

  describe("formatPercentage", () => {
    it("should append percent sign and round to 1 decimal point", () => {
      expect(formatPercentage(84.34)).toBe("84.3%");
    });
  });

  describe("getStatusColor", () => {
    it("should return the right CSS classes for status values", () => {
      expect(getStatusColor("critical")).toContain("text-danger");
      expect(getStatusColor("normal")).toContain("text-success");
      expect(getStatusColor("warning")).toContain("text-warning");
      expect(getStatusColor("info")).toContain("text-primary");
      expect(getStatusColor("unknown")).toContain("text-surface");
    });
  });

  describe("getRandomInRange", () => {
    it("should return a number in the specified range", () => {
      const min = 5;
      const max = 15;
      const result = getRandomInRange(min, max);
      expect(result).toBeGreaterThanOrEqual(min);
      expect(result).toBeLessThanOrEqual(max);
    });
  });

  describe("generateTimeLabels", () => {
    it("should return correct number of labels", () => {
      const labels = generateTimeLabels(5);
      expect(labels.length).toBe(5);
    });
  });
});
