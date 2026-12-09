import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDomainEntry = {
  Lightsail20161128DeleteDomainEntry: "Lightsail_20161128.DeleteDomainEntry",
} as const;
export type XAmzTargetDeleteDomainEntry =
  | (typeof XAmzTargetDeleteDomainEntry)[keyof typeof XAmzTargetDeleteDomainEntry]
  | (string & {});

export const xAmzTargetDeleteDomainEntrySchema: EnumSchema<XAmzTargetDeleteDomainEntry> =
  s.enumOf<XAmzTargetDeleteDomainEntry>(XAmzTargetDeleteDomainEntry);
