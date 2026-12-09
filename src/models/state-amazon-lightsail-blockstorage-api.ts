import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the status of the disk. */
export const StateAmazonLightsailBlockstorageApi = {
  Pending: "pending",
  Error: "error",
  Available: "available",
  InUse: "in-use",
  Unknown: "unknown",
} as const;
export type StateAmazonLightsailBlockstorageApi =
  | (typeof StateAmazonLightsailBlockstorageApi)[keyof typeof StateAmazonLightsailBlockstorageApi]
  | (string & {});

export const stateAmazonLightsailBlockstorageApiSchema: EnumSchema<StateAmazonLightsailBlockstorageApi> =
  s.enumOf<StateAmazonLightsailBlockstorageApi>(StateAmazonLightsailBlockstorageApi);
