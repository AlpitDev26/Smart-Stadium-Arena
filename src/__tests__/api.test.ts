import { describe, it, expect, vi } from "vitest";
import { GET as getTelemetry } from "../app/api/telemetry/route";
import { GET as getIncidents, POST as postIncident } from "../app/api/incidents/route";
import { POST as postAssistant } from "../app/api/assistant/route";

describe("API Route Handlers", () => {
  describe("Telemetry API (/api/telemetry)", () => {
    it("returns successfully with valid stats", async () => {
      const response = await getTelemetry();
      expect(response.status).toBe(200);
      
      const body = await response.json();
      expect(body.status).toBe("success");
      expect(body.data).toHaveProperty("totalCapacity");
      expect(body.data).toHaveProperty("occupancyRate");
    });
  });

  describe("Incidents API (/api/incidents)", () => {
    it("returns list of current incidents", async () => {
      const response = await getIncidents();
      expect(response.status).toBe(200);
      
      const body = await response.json();
      expect(body.status).toBe("success");
      expect(Array.isArray(body.data)).toBe(true);
    });

    it("creates a new incident on valid payload", async () => {
      const request = new Request("http://localhost:3000/api/incidents", {
        method: "POST",
        body: JSON.stringify({
          type: "crowd_rush",
          location: "Gate C",
          severity: "high",
          description: "Minor congestion surge at Gate C turnstiles."
        })
      });

      const response = await postIncident(request);
      expect(response.status).toBe(201);
      
      const body = await response.json();
      expect(body.status).toBe("success");
      expect(body.data.location).toBe("Gate C");
    });

    it("returns 400 error on missing params", async () => {
      const request = new Request("http://localhost:3000/api/incidents", {
        method: "POST",
        body: JSON.stringify({
          location: "Gate C"
        })
      });

      const response = await postIncident(request);
      expect(response.status).toBe(400);
    });
  });

  describe("AI Assistant API (/api/assistant)", () => {
    it("replies with seat details for seat queries", async () => {
      const request = new Request("http://localhost:3000/api/assistant", {
        method: "POST",
        body: JSON.stringify({
          message: "help me find my seat",
          language: "English"
        })
      });

      const response = await postAssistant(request);
      expect(response.status).toBe(200);
      
      const body = await response.json();
      expect(body.status).toBe("success");
      expect(body.message).toContain("🎫");
    });

    it("returns 400 error when message is blank", async () => {
      const request = new Request("http://localhost:3000/api/assistant", {
        method: "POST",
        body: JSON.stringify({
          language: "English"
        })
      });

      const response = await postAssistant(request);
      expect(response.status).toBe(400);
    });
  });
});
