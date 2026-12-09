import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the automatic snapshot. */
export const StatusAmazonLightsailSnapshotsApi = {
  Success: "Success",
  Failed: "Failed",
  InProgress: "InProgress",
  NotFound: "NotFound",
} as const;
export type StatusAmazonLightsailSnapshotsApi =
  | (typeof StatusAmazonLightsailSnapshotsApi)[keyof typeof StatusAmazonLightsailSnapshotsApi]
  | (string & {});

export const statusAmazonLightsailSnapshotsApiSchema: EnumSchema<StatusAmazonLightsailSnapshotsApi> =
  s.enumOf<StatusAmazonLightsailSnapshotsApi>(StatusAmazonLightsailSnapshotsApi);
