import type { WorkspaceRole } from "@zyt/shared";

export type ZytUser = {
  id: string;
  email: string;
  name: string;
  timezone: string;
  status: "active" | "invited" | "disabled";
};

export type ZytMembership = {
  userId: string;
  workspaceId: string;
  role: WorkspaceRole;
};

export type ZytInvite = {
  id: string;
  email: string;
  workspaceId: string;
  role: WorkspaceRole;
  expiresAt: string;
};

export type AuditRecord = {
  id: string;
  workspaceId: string;
  actorId: string;
  action: string;
  target: string;
  createdAt: string;
};

export const workspaces = [{ id: "workspace-zyt", name: "ZYT Studio", timezone: "America/Toronto", currency: "CAD" }];

export const users: ZytUser[] = [
  { id: "user-owner", email: "alex@zyt.studio", name: "Alex Morgan", timezone: "America/Toronto", status: "active" },
  { id: "user-manager", email: "maya@zyt.studio", name: "Maya Chen", timezone: "America/Vancouver", status: "active" },
  { id: "user-talent", email: "jordan@zyt.studio", name: "Jordan Bell", timezone: "Africa/Lagos", status: "active" },
  { id: "user-client", email: "client@brand.com", name: "Nora Client", timezone: "America/Toronto", status: "active" },
];

export const memberships: ZytMembership[] = [
  { userId: "user-owner", workspaceId: "workspace-zyt", role: "owner" },
  { userId: "user-manager", workspaceId: "workspace-zyt", role: "manager" },
  { userId: "user-talent", workspaceId: "workspace-zyt", role: "talent" },
  { userId: "user-client", workspaceId: "workspace-zyt", role: "client" },
];

export const invites: ZytInvite[] = [];

export const auditRecords: AuditRecord[] = [
  { id: "audit-001", workspaceId: "workspace-zyt", actorId: "user-owner", action: "workspace.created", target: "workspace-zyt", createdAt: "2026-12-08T12:00:00.000Z" },
];

export const roleDashboardPaths: Record<WorkspaceRole, string[]> = {
  owner: ["overview", "users", "billing", "settings", "audit"],
  manager: ["overview", "projects", "clients", "timeline", "talent"],
  talent: ["overview", "assignments", "calendar", "deliverables"],
  client: ["overview", "projects", "deliverables", "chat"],
  guest: ["deliverables"],
};

export function getMembership(workspaceId: string, userId: string) {
  return memberships.find((membership) => membership.workspaceId === workspaceId && membership.userId === userId);
}

export function canAccessWorkspace(workspaceId: string, userId: string) {
  return getMembership(workspaceId, userId) !== undefined;
}

export function canViewAudit(role: WorkspaceRole) {
  return role === "owner";
}

export function canInvite(role: WorkspaceRole) {
  return role === "owner" || role === "manager";
}

export function canChangeRole(actorRole: WorkspaceRole, targetRole: WorkspaceRole) {
  if (actorRole === "owner") return true;
  if (actorRole === "manager") return targetRole === "talent" || targetRole === "client" || targetRole === "guest";
  return false;
}
