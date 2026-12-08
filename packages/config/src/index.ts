export const zytAppConfig = {
  appName: "ZYT",
  defaultTimezone: "America/Toronto",
  supportedTimezones: ["America/Toronto", "America/Vancouver", "Africa/Lagos"] as const,
  supportedCurrencies: ["CAD", "NGN"] as const,
} as const;
