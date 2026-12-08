import { ZYT_TIMEZONES } from "@zyt/shared";

console.log("ZYT worker placeholder", { supportedTimezones: ZYT_TIMEZONES });

export function workerReady() {
  return { status: "ready", queue: "phase-0-placeholder" };
}
