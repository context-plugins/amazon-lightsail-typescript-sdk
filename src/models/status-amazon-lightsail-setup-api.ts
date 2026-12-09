import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the SetupInstanceHttps request. */
export const StatusAmazonLightsailSetupApi = {
  Succeeded: "succeeded",
  Failed: "failed",
  InProgress: "inProgress",
} as const;
export type StatusAmazonLightsailSetupApi =
  | (typeof StatusAmazonLightsailSetupApi)[keyof typeof StatusAmazonLightsailSetupApi]
  | (string & {});

export const statusAmazonLightsailSetupApiSchema: EnumSchema<StatusAmazonLightsailSetupApi> =
  s.enumOf<StatusAmazonLightsailSetupApi>(StatusAmazonLightsailSetupApi);
