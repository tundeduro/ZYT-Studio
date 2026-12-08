export type WorkspaceRole = "owner" | "manager" | "talent" | "client" | "guest";

export type ProjectStatus = "lead" | "active" | "review" | "delivered" | "archived";

export type CurrencyCode = "CAD" | "NGN";

export type ZytEnvironment = "development" | "staging" | "production";

export const ZYT_TIMEZONES = [
  "America/Toronto",
  "America/Vancouver",
  "Africa/Lagos",
] as const;
