import { describe, expect, it } from "vitest";
import { canAccessWorkspace, canChangeRole, canInvite, canViewAudit, getMembership } from "./phase1";

describe("Phase 1 workspace permissions", () => {
  it("allows only members to access a workspace", () => {
    expect(canAccessWorkspace("workspace-zyt", "user-owner")).toBe(true);
    expect(canAccessWorkspace("workspace-other", "user-owner")).toBe(false);
  });

  it("returns role-aware memberships", () => {
    expect(getMembership("workspace-zyt", "user-client")?.role).toBe("client");
  });

  it("restricts audit access to owners", () => {
    expect(canViewAudit("owner")).toBe(true);
    expect(canViewAudit("manager")).toBe(false);
  });

  it("allows owners and managers to invite", () => {
    expect(canInvite("owner")).toBe(true);
    expect(canInvite("manager")).toBe(true);
    expect(canInvite("talent")).toBe(false);
  });

  it("prevents managers from assigning owner or manager roles", () => {
    expect(canChangeRole("manager", "talent")).toBe(true);
    expect(canChangeRole("manager", "owner")).toBe(false);
    expect(canChangeRole("talent", "client")).toBe(false);
  });
});
