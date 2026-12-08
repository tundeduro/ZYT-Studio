export type ClientStatus = "lead" | "active" | "past";

export type ZytClient = {
  id: string;
  workspaceId: string;
  name: string;
  type: "artist" | "label" | "brand" | "agency";
  status: ClientStatus;
  contacts: string[];
  tags: string[];
  notes: string;
};

export type ProjectStage = "Brief" | "Discovery" | "Concept" | "Production" | "Review" | "Revisions" | "Approval" | "Delivery" | "Archive";

export type ZytProject = {
  id: string;
  workspaceId: string;
  clientId: string;
  title: string;
  type: "single release" | "music video" | "content shoot" | "event" | "artist development";
  stage: ProjectStage;
  ownerId: string;
  budget: number;
  currency: "CAD" | "NGN";
  startDate: string;
  dueDate: string;
};

export type ZytTask = {
  id: string;
  workspaceId: string;
  projectId: string;
  title: string;
  assigneeId: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  dueDate: string;
  internal: boolean;
};

export type ZytDeliverable = {
  id: string;
  workspaceId: string;
  projectId: string;
  name: string;
  version: number;
  approvalStatus: "pending" | "changes-requested" | "approved" | "locked";
};

export type StageHistory = {
  projectId: string;
  fromStage: ProjectStage;
  toStage: ProjectStage;
  changedBy: string;
  changedAt: string;
};

export const clientStages: ProjectStage[] = ["Brief", "Discovery", "Concept", "Production", "Review", "Revisions", "Approval", "Delivery", "Archive"];

export const clients: ZytClient[] = [
  { id: "client-nike", workspaceId: "workspace-zyt", name: "Nike Creative", type: "brand", status: "active", contacts: ["nora@nike.com"], tags: ["campaign", "global"], notes: "Internal note: priority account." },
  { id: "client-faye", workspaceId: "workspace-zyt", name: "Faye Adu", type: "artist", status: "active", contacts: ["faye@artist.com"], tags: ["editorial", "music"], notes: "Prefers Toronto availability." },
  { id: "client-nova", workspaceId: "workspace-zyt", name: "Nova Records", type: "label", status: "lead", contacts: ["team@novarecords.com"], tags: ["label", "new-lead"], notes: "Interested in album rollout support." },
];

export const projects: ZytProject[] = [
  { id: "project-nike", workspaceId: "workspace-zyt", clientId: "client-nike", title: "Nike Brand Campaign", type: "content shoot", stage: "Production", ownerId: "user-manager", budget: 48000, currency: "CAD", startDate: "2026-12-08", dueDate: "2026-12-18" },
  { id: "project-faye", workspaceId: "workspace-zyt", clientId: "client-faye", title: "Faye Spring Editorial", type: "music video", stage: "Review", ownerId: "user-manager", budget: 22000, currency: "CAD", startDate: "2026-12-10", dueDate: "2026-12-22" },
  { id: "project-nova", workspaceId: "workspace-zyt", clientId: "client-nova", title: "Nova Album Rollout", type: "artist development", stage: "Brief", ownerId: "user-owner", budget: 8500, currency: "NGN", startDate: "2027-01-05", dueDate: "2027-03-01" },
];

export const tasks: ZytTask[] = [
  { id: "task-shot-list", workspaceId: "workspace-zyt", projectId: "project-nike", title: "Approve final shot list", assigneeId: "user-manager", status: "in-progress", priority: "high", dueDate: "2026-12-10", internal: true },
  { id: "task-export", workspaceId: "workspace-zyt", projectId: "project-faye", title: "Upload editorial selects", assigneeId: "user-talent", status: "todo", priority: "medium", dueDate: "2026-12-12", internal: false },
];

export const deliverables: ZytDeliverable[] = [
  { id: "deliverable-nike", workspaceId: "workspace-zyt", projectId: "project-nike", name: "Campaign master selects", version: 2, approvalStatus: "pending" },
  { id: "deliverable-faye", workspaceId: "workspace-zyt", projectId: "project-faye", name: "Editorial proof v1", version: 1, approvalStatus: "changes-requested" },
];

export const stageHistory: StageHistory[] = [
  { projectId: "project-nike", fromStage: "Brief", toStage: "Discovery", changedBy: "user-manager", changedAt: "2026-12-08T09:30:00.000Z" },
  { projectId: "project-nike", fromStage: "Discovery", toStage: "Concept", changedBy: "user-manager", changedAt: "2026-12-09T14:10:00.000Z" },
];

export function getWorkspaceClients(workspaceId: string) {
  return clients.filter((client) => client.workspaceId === workspaceId);
}

export function getWorkspaceProjects(workspaceId: string) {
  return projects.filter((project) => project.workspaceId === workspaceId);
}

export function getProjectTasks(workspaceId: string, projectId: string) {
  return tasks.filter((task) => task.workspaceId === workspaceId && task.projectId === projectId);
}

export function getProjectDeliverables(workspaceId: string, projectId: string) {
  return deliverables.filter((deliverable) => deliverable.workspaceId === workspaceId && deliverable.projectId === projectId);
}

export function moveProjectStage(workspaceId: string, projectId: string, stage: ProjectStage, changedBy: string) {
  const project = projects.find((item) => item.workspaceId === workspaceId && item.id === projectId);
  if (!project) return null;
  const fromStage = project.stage;
  project.stage = stage;
  stageHistory.push({ projectId, fromStage, toStage: stage, changedBy, changedAt: new Date().toISOString() });
  return project;
}

export function updateDeliverableApproval(workspaceId: string, deliverableId: string, status: ZytDeliverable["approvalStatus"]) {
  const deliverable = deliverables.find((item) => item.workspaceId === workspaceId && item.id === deliverableId);
  if (!deliverable) return null;
  if (deliverable.approvalStatus === "locked" && status !== "locked") return deliverable;
  deliverable.approvalStatus = status;
  if (status === "approved") deliverable.approvalStatus = "locked";
  return deliverable;
}
