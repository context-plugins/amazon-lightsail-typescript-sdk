import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDomainEntry = {
  Lightsail20161128UpdateDomainEntry: "Lightsail_20161128.UpdateDomainEntry",
} as const;
export type XAmzTargetUpdateDomainEntry =
  | (typeof XAmzTargetUpdateDomainEntry)[keyof typeof XAmzTargetUpdateDomainEntry]
  | (string & {});

export const xAmzTargetUpdateDomainEntrySchema: EnumSchema<XAmzTargetUpdateDomainEntry> =
  s.enumOf<XAmzTargetUpdateDomainEntry>(XAmzTargetUpdateDomainEntry);
