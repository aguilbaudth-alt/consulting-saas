import { afterEach, describe, expect, it, vi } from "vitest";
import { submitLead } from "./leads";

const lead = {
  name: "Test User",
  email: "test@example.com",
  company: "Example Company",
  source: "contact" as const,
  message: "Test message",
  lang: "en" as const,
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("submitLead", () => {
  it("posts the lead as JSON text to the configured endpoint", async () => {
    vi.stubEnv("VITE_GOOGLE_SCRIPT_URL", "https://example.test/leads");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await submitLead(lead);

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith("https://example.test/leads", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(lead),
    });
  });

  it("rejects when the endpoint returns an error", async () => {
    vi.stubEnv("VITE_GOOGLE_SCRIPT_URL", "https://example.test/leads");
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Service unavailable", {
          status: 503,
          statusText: "Service Unavailable",
        }),
      ),
    );

    await expect(submitLead(lead)).rejects.toThrow("Submission failed (HTTP 503)");
  });

  it("rejects without making a request when the endpoint is missing", async () => {
    vi.stubEnv("VITE_GOOGLE_SCRIPT_URL", "");
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitLead(lead)).rejects.toThrow("Lead capture is not configured.");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
