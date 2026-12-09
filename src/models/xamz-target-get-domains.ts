import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDomains = {
  Lightsail20161128GetDomains: "Lightsail_20161128.GetDomains",
} as const;
export type XAmzTargetGetDomains =
  | (typeof XAmzTargetGetDomains)[keyof typeof XAmzTargetGetDomains]
  | (string & {});

export const xAmzTargetGetDomainsSchema: EnumSchema<XAmzTargetGetDomains> =
  s.enumOf<XAmzTargetGetDomains>(XAmzTargetGetDomains);
