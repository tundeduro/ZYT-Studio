import { describe, expect, it } from "vitest";
import app from "./index";

describe("ZYT API", () => {
  it("returns health status", async () => {
    const response = await app.request("/health");
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: "ok", service: "zyt-api" });
  });

  it("returns Phase 1 identity", async () => {
    const response = await app.request("/");
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ name: "ZYT API", phase: 1 });
  });

  it("returns a workspace only to a member", async () => {
    const allowed = await app.request("/phase1/workspaces/workspace-zyt", { headers: { "x-zyt-user": "user-owner" } });
    expect(allowed.status).toBe(200);

    const denied = await app.request("/phase1/workspaces/workspace-zyt", { headers: { "x-zyt-user": "user-external" } });
    expect(denied.status).toBe(403);
  });

  it("restricts audit records to owners", async () => {
    const denied = await app.request("/phase1/workspaces/workspace-zyt/audit", { headers: { "x-zyt-user": "user-manager" } });
    expect(denied.status).toBe(403);

    const allowed = await app.request("/phase1/workspaces/workspace-zyt/audit", { headers: { "x-zyt-user": "user-owner" } });
    expect(allowed.status).toBe(200);
  });

  it("allows owners and managers to invite users", async () => {
    const response = await app.request("/phase1/workspaces/workspace-zyt/invites", {
      method: "POST",
      headers: { "content-type": "application/json", "x-zyt-user": "user-manager" },
      body: JSON.stringify({ email: "new@zyt.studio", role: "talent" }),
    });
    expect(response.status).toBe(201);
  });
});

describe("ZYT Phase 3 file routes", () => {
  it("lists project files only to workspace members", async () => {
    const allowed = await app.request("/phase3/workspaces/workspace-zyt/projects/project-nike/files", { headers: { "x-zyt-user": "user-manager" } });
    expect(allowed.status).toBe(200);
    const denied = await app.request("/phase3/workspaces/workspace-zyt/projects/project-nike/files", { headers: { "x-zyt-user": "user-external" } });
    expect(denied.status).toBe(403);
  });

  it("rejects oversized upload requests", async () => {
    const response = await app.request("/phase3/workspaces/workspace-zyt/projects/project-nike/uploads", {
      method: "POST",
      headers: { "content-type": "application/json", "x-zyt-user": "user-manager" },
      body: JSON.stringify({ name: "huge.mp4", size: 6 * 1024 * 1024 * 1024, mimeType: "video/mp4" }),
    });
    expect(response.status).toBe(400);
  });

  it("creates protected share links for authorized roles", async () => {
    const response = await app.request("/phase3/files/file-nike-selects/share", {
      method: "POST",
      headers: { "content-type": "application/json", "x-zyt-user": "user-manager" },
      body: JSON.stringify({ expiresAt: "2026-12-15T00:00:00.000Z", passwordProtected: true, downloadLimit: 3 }),
    });
    expect(response.status).toBe(201);
  });
});
