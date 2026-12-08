import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { auditRecords, canAccessWorkspace, canInvite, canViewAudit, getMembership, invites, roleDashboardPaths, users, workspaces } from "./phase1";
import { clientStages, getProjectDeliverables, getProjectTasks, getWorkspaceClients, getWorkspaceProjects, moveProjectStage, stageHistory, updateDeliverableApproval } from "./phase2";
import { createFileShare, createMultipartUpload, getFileComments, getFileVersions, getProjectFiles, recordUploadedBytes } from "./phase3";

const app = new Hono();

app.get("/health", (context) => context.json({ status: "ok", service: "zyt-api" }));
app.get("/", (context) => context.json({ name: "ZYT API", phase: 1 }));

app.get("/phase1/workspaces/:workspaceId", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const userId = context.req.header("x-zyt-user") ?? "";
  if (!canAccessWorkspace(workspaceId, userId)) return context.json({ error: "Forbidden" }, 403);

  const membership = getMembership(workspaceId, userId);
  const workspace = workspaces.find((item) => item.id === workspaceId);
  if (!workspace || !membership) return context.json({ error: "Not found" }, 404);

  return context.json({ workspace, role: membership.role, dashboard: roleDashboardPaths[membership.role] });
});

app.get("/phase1/workspaces/:workspaceId/users", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership) return context.json({ error: "Forbidden" }, 403);
  if (membership.role !== "owner") return context.json({ error: "Forbidden" }, 403);
  return context.json({ users });
});

app.get("/phase1/workspaces/:workspaceId/audit", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership) return context.json({ error: "Forbidden" }, 403);
  if (!canViewAudit(membership.role)) return context.json({ error: "Forbidden" }, 403);
  return context.json({ records: auditRecords.filter((record) => record.workspaceId === workspaceId) });
});

app.post("/phase1/workspaces/:workspaceId/invites", async (context) => {
  const workspaceId = context.req.param("workspaceId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership || !canInvite(membership.role)) return context.json({ error: "Forbidden" }, 403);

  const body = await context.req.json<{ email?: string; role?: "manager" | "talent" | "client" | "guest" }>();
  if (!body.email || !body.role) return context.json({ error: "Email and role are required" }, 400);

  const invite = {
    id: `invite-${invites.length + 1}`,
    email: body.email,
    workspaceId,
    role: body.role,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  };
  invites.push(invite);
  return context.json({ invite }, 201);
});

app.get("/phase2/workspaces/:workspaceId/clients", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership || !["owner", "manager"].includes(membership.role)) return context.json({ error: "Forbidden" }, 403);
  return context.json({ clients: getWorkspaceClients(workspaceId) });
});

app.get("/phase2/workspaces/:workspaceId/projects", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership) return context.json({ error: "Forbidden" }, 403);
  const projects = getWorkspaceProjects(workspaceId);
  if (membership.role === "client") return context.json({ projects: projects.map((project) => ({ id: project.id, workspaceId: project.workspaceId, clientId: project.clientId, title: project.title, type: project.type, stage: project.stage, startDate: project.startDate, dueDate: project.dueDate, currency: project.currency })) });
  return context.json({ projects, stages: clientStages, stageHistory });
});

app.get("/phase2/workspaces/:workspaceId/projects/:projectId/tasks", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const projectId = context.req.param("projectId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership) return context.json({ error: "Forbidden" }, 403);
  const tasks = getProjectTasks(workspaceId, projectId).filter((task) => membership.role !== "client" || !task.internal);
  return context.json({ tasks });
});

app.get("/phase2/workspaces/:workspaceId/projects/:projectId/deliverables", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const projectId = context.req.param("projectId");
  const userId = context.req.header("x-zyt-user") ?? "";
  if (!getMembership(workspaceId, userId)) return context.json({ error: "Forbidden" }, 403);
  return context.json({ deliverables: getProjectDeliverables(workspaceId, projectId) });
});

app.post("/phase2/workspaces/:workspaceId/projects/:projectId/stage", async (context) => {
  const workspaceId = context.req.param("workspaceId");
  const projectId = context.req.param("projectId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership || !["owner", "manager"].includes(membership.role)) return context.json({ error: "Forbidden" }, 403);
  const body = await context.req.json<{ stage?: (typeof clientStages)[number] }>();
  if (!body.stage) return context.json({ error: "Stage is required" }, 400);
  const project = moveProjectStage(workspaceId, projectId, body.stage, userId);
  if (!project) return context.json({ error: "Project not found" }, 404);
  return context.json({ project });
});

app.post("/phase2/workspaces/:workspaceId/deliverables/:deliverableId/approval", async (context) => {
  const workspaceId = context.req.param("workspaceId");
  const deliverableId = context.req.param("deliverableId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership || !["owner", "manager", "client"].includes(membership.role)) return context.json({ error: "Forbidden" }, 403);
  const body = await context.req.json<{ status?: "pending" | "changes-requested" | "approved" }>();
  if (!body.status) return context.json({ error: "Approval status is required" }, 400);
  const deliverable = updateDeliverableApproval(workspaceId, deliverableId, body.status);
  if (!deliverable) return context.json({ error: "Deliverable not found" }, 404);
  return context.json({ deliverable });
});

app.get("/phase3/workspaces/:workspaceId/projects/:projectId/files", (context) => {
  const workspaceId = context.req.param("workspaceId");
  const projectId = context.req.param("projectId");
  const userId = context.req.header("x-zyt-user") ?? "";
  if (!getMembership(workspaceId, userId)) return context.json({ error: "Forbidden" }, 403);
  return context.json({ files: getProjectFiles(workspaceId, projectId) });
});

app.post("/phase3/workspaces/:workspaceId/projects/:projectId/uploads", async (context) => {
  const workspaceId = context.req.param("workspaceId");
  const projectId = context.req.param("projectId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership(workspaceId, userId);
  if (!membership) return context.json({ error: "Forbidden" }, 403);
  const body = await context.req.json<{ name?: string; size?: number; mimeType?: string }>();
  if (!body.name || !body.size || !body.mimeType) return context.json({ error: "Name, size and MIME type are required" }, 400);
  const upload = createMultipartUpload(workspaceId, projectId, body.name, body.size, body.mimeType);
  if (!upload) return context.json({ error: "Upload rejected", reason: "Unsupported, empty or oversized file" }, 400);
  return context.json({ upload, strategy: "multipart-resumable", expiresInSeconds: 900 }, 201);
});

app.post("/phase3/uploads/:uploadId/progress", async (context) => {
  const uploadId = context.req.param("uploadId");
  const body = await context.req.json<{ uploadedBytes?: number }>();
  if (!body.uploadedBytes || body.uploadedBytes < 0) return context.json({ error: "Uploaded byte count is required" }, 400);
  const upload = recordUploadedBytes(uploadId, body.uploadedBytes);
  if (!upload) return context.json({ error: "Upload not found" }, 404);
  return context.json({ upload });
});

app.get("/phase3/files/:fileId/versions", (context) => {
  const fileId = context.req.param("fileId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const hasAccess = getMembership("workspace-zyt", userId);
  if (!hasAccess) return context.json({ error: "Forbidden" }, 403);
  return context.json({ versions: getFileVersions(fileId) });
});

app.post("/phase3/files/:fileId/share", async (context) => {
  const fileId = context.req.param("fileId");
  const userId = context.req.header("x-zyt-user") ?? "";
  const membership = getMembership("workspace-zyt", userId);
  if (!membership || !["owner", "manager", "talent"].includes(membership.role)) return context.json({ error: "Forbidden" }, 403);
  const body = await context.req.json<{ expiresAt?: string; passwordProtected?: boolean; downloadLimit?: number }>();
  if (!body.expiresAt) return context.json({ error: "Expiry is required" }, 400);
  const share = createFileShare(fileId, body.expiresAt, body.passwordProtected ?? false, body.downloadLimit ?? 10);
  if (!share) return context.json({ error: "File not found" }, 404);
  return context.json({ share }, 201);
});

app.get("/phase3/files/:fileId/comments", (context) => {
  const fileId = context.req.param("fileId");
  const userId = context.req.header("x-zyt-user") ?? "";
  if (!getMembership("workspace-zyt", userId)) return context.json({ error: "Forbidden" }, 403);
  return context.json({ comments: getFileComments(fileId) });
});

serve({ fetch: app.fetch, port: 3001 });

export default app;
