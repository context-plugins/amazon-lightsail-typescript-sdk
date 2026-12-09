import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the contact method. A contact method has the following possible status:
 * PendingVerification - The contact method has not yet been verified, and the verification has not
 * yet expired. Valid - The contact method has been verified. InValid - An attempt was made to
 * verify the contact method, but the verification has expired.
 */
export const StatusAmazonLightsailContactMethodsApi = {
  PendingVerification: "PendingVerification",
  Valid: "Valid",
  Invalid: "Invalid",
} as const;
export type StatusAmazonLightsailContactMethodsApi =
  | (typeof StatusAmazonLightsailContactMethodsApi)[keyof typeof StatusAmazonLightsailContactMethodsApi]
  | (string & {});

export const statusAmazonLightsailContactMethodsApiSchema: EnumSchema<StatusAmazonLightsailContactMethodsApi> =
  s.enumOf<StatusAmazonLightsailContactMethodsApi>(StatusAmazonLightsailContactMethodsApi);
