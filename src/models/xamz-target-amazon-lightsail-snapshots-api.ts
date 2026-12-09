import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailSnapshotsApi = {
  Lightsail20161128ExportSnapshot: "Lightsail_20161128.ExportSnapshot",
} as const;
export type XAmzTargetAmazonLightsailSnapshotsApi =
  | (typeof XAmzTargetAmazonLightsailSnapshotsApi)[keyof typeof XAmzTargetAmazonLightsailSnapshotsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailSnapshotsApiSchema: EnumSchema<XAmzTargetAmazonLightsailSnapshotsApi> =
  s.enumOf<XAmzTargetAmazonLightsailSnapshotsApi>(XAmzTargetAmazonLightsailSnapshotsApi);
