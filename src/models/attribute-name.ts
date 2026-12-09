import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the attribute you want to update. */
export const AttributeName = {
  HealthCheckPath: "HealthCheckPath",
  SessionStickinessEnabled: "SessionStickinessEnabled",
  SessionStickinessLbCookieDurationSeconds: "SessionStickiness_LB_CookieDurationSeconds",
  HttpsRedirectionEnabled: "HttpsRedirectionEnabled",
  TlsPolicyName: "TlsPolicyName",
} as const;
export type AttributeName = (typeof AttributeName)[keyof typeof AttributeName] | (string & {});

export const attributeNameSchema: EnumSchema<AttributeName> = s.enumOf<AttributeName>(AttributeName);
