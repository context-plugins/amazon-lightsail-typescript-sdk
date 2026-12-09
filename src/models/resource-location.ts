import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionNameSchema, type RegionName } from "./region-name.js";

export type ResourceLocation = {
  /** The Availability Zone. Follows the format us-east-2a (case-sensitive). */
  availabilityZone?: string;
  /** The Amazon Web Services Region name. */
  regionName?: RegionName;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceLocationSchema: Schema<ResourceLocation> = s.object<ResourceLocation>(
  {
    availabilityZone: s.optional(s.string()),
    regionName: s.optional(s.lazy(() => regionNameSchema)),
  },
  { additionalProperties: s.json() },
);
