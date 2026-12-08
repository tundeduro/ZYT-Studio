import { describe, expect, it } from "vitest";
import { getProjectDeliverables, getProjectTasks, getWorkspaceClients, getWorkspaceProjects, moveProjectStage, updateDeliverableApproval } from "./phase2";

describe("Phase 2 domain behavior", () => {
  it("isolates clients and projects by workspace", () => {
    expect(getWorkspaceClients("workspace-zyt")).toHaveLength(3);
    expect(getWorkspaceClients("workspace-other")).toHaveLength(0);
    expect(getWorkspaceProjects("workspace-zyt")).toHaveLength(3);
  });

  it("filters tasks and deliverables to a project and workspace", () => {
    expect(getProjectTasks("workspace-zyt", "project-nike")).toHaveLength(1);
    expect(getProjectTasks("workspace-zyt", "project-other")).toHaveLength(0);
    expect(getProjectDeliverables("workspace-zyt", "project-faye")).toHaveLength(1);
  });

  it("records project stage changes", () => {
    const project = moveProjectStage("workspace-zyt", "project-nike", "Review", "user-manager");
    expect(project?.stage).toBe("Review");
  });

  it("locks an approved deliverable", () => {
    const deliverable = updateDeliverableApproval("workspace-zyt", "deliverable-nike", "approved");
    expect(deliverable?.approvalStatus).toBe("locked");
  });

  it("provides a lead that can become a project", () => {
    const lead = getWorkspaceClients("workspace-zyt").find((client) => client.status === "lead");
    expect(lead?.name).toBe("Nova Records");
    expect(getWorkspaceProjects("workspace-zyt").some((project) => project.clientId === "client-nova")).toBe(true);
  });
});
