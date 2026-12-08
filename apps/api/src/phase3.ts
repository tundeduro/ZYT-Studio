export type FileScanStatus = "pending" | "clean" | "quarantine";
export type FileCommentKind = "general" | "timecode" | "region";

export type ZytFile = {
  id: string;
  workspaceId: string;
  projectId: string;
  folder: string;
  name: string;
  size: number;
  mimeType: string;
  storageKey: string;
  version: number;
  checksum: string;
  scanStatus: FileScanStatus;
  createdBy: string;
};

export type ZytFileVersion = {
  id: string;
  fileId: string;
  version: number;
  size: number;
  checksum: string;
  storageKey: string;
};

export type ZytFileShare = {
  id: string;
  fileId: string;
  expiresAt: string;
  passwordProtected: boolean;
  downloadLimit: number;
};

export type ZytFileComment = {
  id: string;
  fileId: string;
  authorId: string;
  body: string;
  kind: FileCommentKind;
  timecode?: number;
  region?: { x: number; y: number; width: number; height: number };
};

export type MultipartUpload = {
  id: string;
  workspaceId: string;
  projectId: string;
  name: string;
  size: number;
  mimeType: string;
  uploadedBytes: number;
  completed: boolean;
};

export const allowedFileTypes = ["image/jpeg", "image/png", "application/pdf", "video/mp4", "audio/mpeg", "audio/wav"];

export const files: ZytFile[] = [
  { id: "file-nike-selects", workspaceId: "workspace-zyt", projectId: "project-nike", folder: "Works in Progress", name: "campaign-selects.zip", size: 184000000, mimeType: "application/zip", storageKey: "workspace-zyt/project-nike/campaign-selects.zip", version: 3, checksum: "sha256:nike-001", scanStatus: "clean", createdBy: "user-talent" },
  { id: "file-faye-proof", workspaceId: "workspace-zyt", projectId: "project-faye", folder: "Works in Progress", name: "editorial-proof-v1.pdf", size: 12600000, mimeType: "application/pdf", storageKey: "workspace-zyt/project-faye/editorial-proof-v1.pdf", version: 1, checksum: "sha256:faye-001", scanStatus: "clean", createdBy: "user-talent" },
  { id: "file-mix", workspaceId: "workspace-zyt", projectId: "project-nova", folder: "Raw", name: "demo-master.wav", size: 720000000, mimeType: "audio/wav", storageKey: "workspace-zyt/project-nova/demo-master.wav", version: 1, checksum: "sha256:nova-001", scanStatus: "pending", createdBy: "user-talent" },
];

export const fileVersions: ZytFileVersion[] = [
  { id: "version-nike-1", fileId: "file-nike-selects", version: 1, size: 120000000, checksum: "sha256:nike-v1", storageKey: "workspace-zyt/project-nike/campaign-selects-v1.zip" },
  { id: "version-nike-2", fileId: "file-nike-selects", version: 2, size: 150000000, checksum: "sha256:nike-v2", storageKey: "workspace-zyt/project-nike/campaign-selects-v2.zip" },
];

export const fileShares: ZytFileShare[] = [];
export const fileComments: ZytFileComment[] = [
  { id: "comment-mix-1", fileId: "file-mix", authorId: "user-client", body: "The vocal comes in too early here.", kind: "timecode", timecode: 82 },
  { id: "comment-proof-1", fileId: "file-faye-proof", authorId: "user-manager", body: "Keep this treatment area consistent.", kind: "region", region: { x: 18, y: 24, width: 32, height: 18 } },
];

export const uploads: MultipartUpload[] = [];

export function getProjectFiles(workspaceId: string, projectId: string) {
  return files.filter((file) => file.workspaceId === workspaceId && file.projectId === projectId);
}

export function validateFileUpload(input: { mimeType: string; size: number }) {
  if (!allowedFileTypes.includes(input.mimeType) && input.mimeType !== "application/zip") {
    return { valid: false, reason: "Unsupported file type" };
  }
  if (input.size <= 0) return { valid: false, reason: "File is empty" };
  if (input.size > 5 * 1024 * 1024 * 1024) return { valid: false, reason: "File exceeds 5 GB" };
  return { valid: true, reason: null };
}

export function createMultipartUpload(workspaceId: string, projectId: string, name: string, size: number, mimeType: string) {
  const validation = validateFileUpload({ size, mimeType });
  if (!validation.valid) return null;
  const upload: MultipartUpload = { id: `upload-${uploads.length + 1}`, workspaceId, projectId, name, size, mimeType, uploadedBytes: 0, completed: false };
  uploads.push(upload);
  return upload;
}

export function recordUploadedBytes(uploadId: string, uploadedBytes: number) {
  const upload = uploads.find((item) => item.id === uploadId);
  if (!upload) return null;
  upload.uploadedBytes = Math.min(upload.size, upload.uploadedBytes + uploadedBytes);
  upload.completed = upload.uploadedBytes >= upload.size;
  return upload;
}

export function getFileVersions(fileId: string) {
  return fileVersions.filter((version) => version.fileId === fileId);
}

export function createFileShare(fileId: string, expiresAt: string, passwordProtected: boolean, downloadLimit: number) {
  const file = files.find((item) => item.id === fileId);
  if (!file) return null;
  const share: ZytFileShare = { id: `share-${fileShares.length + 1}`, fileId, expiresAt, passwordProtected, downloadLimit };
  fileShares.push(share);
  return share;
}

export function getFileComments(fileId: string) {
  return fileComments.filter((comment) => comment.fileId === fileId);
}
