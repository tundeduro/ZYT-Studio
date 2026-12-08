import { describe, expect, it } from "vitest";
import { workerReady } from "./index";

describe("ZYT worker", () => {
  it("reports phase zero readiness", () => {
    expect(workerReady()).toEqual({ status: "ready", queue: "phase-0-placeholder" });
  });
});
