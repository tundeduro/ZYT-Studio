import { describe, expect, it } from "vitest";
import { createFileShare, createMultipartUpload, getFileComments, getFileVersions, getProjectFiles, recordUploadedBytes, validateFileUpload } from "./phase3";

describe("Phase 3 file sharing", () => {
  it("isolates project files by workspace", () => {
    expect(getProjectFiles("workspace-zyt", "project-nike")).toHaveLength(1);
    expect(getProjectFiles("workspace-zyt", "project-other")).toHaveLength(0);
  });

  it("allows supported file types and rejects oversized uploads", () => {
    expect(validateFileUpload({ mimeType: "application/pdf", size: 120000 }).valid).toBe(true);
    expect(validateFileUpload({ mimeType: "application/pdf", size: 6 * 1024 * 1024 * 1024 }).reason).toBe("File exceeds 5 GB");
  });

  it("supports resumable multipart progress", () => {
    const upload = createMultipartUpload("workspace-zyt", "project-nike", "raw.mp4", 1000, "video/mp4");
    expect(upload).not.toBeNull();
    const resumed = recordUploadedBytes(upload!.id, 600);
    expect(resumed?.uploadedBytes).toBe(600);
    expect(resumed?.completed).toBe(false);
    expect(recordUploadedBytes(upload!.id, 400)?.completed).toBe(true);
  });

  it("returns versions and protects share links", () => {
    expect(getFileVersions("file-nike-selects")).toHaveLength(2);
    const share = createFileShare("file-nike-selects", "2026-12-15T00:00:00.000Z", true, 5);
    expect(share?.passwordProtected).toBe(true);
    expect(share?.downloadLimit).toBe(5);
  });

  it("supports time-coded and region comments", () => {
    expect(getFileComments("file-mix")[0].kind).toBe("timecode");
    expect(getFileComments("file-mix")[0].timecode).toBe(82);
    expect(getFileComments("file-faye-proof")[0].kind).toBe("region");
  });
});
