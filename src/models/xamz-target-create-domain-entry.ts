import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDomainEntry = {
  Lightsail20161128CreateDomainEntry: "Lightsail_20161128.CreateDomainEntry",
} as const;
export type XAmzTargetCreateDomainEntry =
  | (typeof XAmzTargetCreateDomainEntry)[keyof typeof XAmzTargetCreateDomainEntry]
  | (string & {});

export const xAmzTargetCreateDomainEntrySchema: EnumSchema<XAmzTargetCreateDomainEntry> =
  s.enumOf<XAmzTargetCreateDomainEntry>(XAmzTargetCreateDomainEntry);
