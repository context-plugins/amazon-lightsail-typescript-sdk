import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDomain = {
  Lightsail20161128GetDomain: "Lightsail_20161128.GetDomain",
} as const;
export type XAmzTargetGetDomain =
  | (typeof XAmzTargetGetDomain)[keyof typeof XAmzTargetGetDomain]
  | (string & {});

export const xAmzTargetGetDomainSchema: EnumSchema<XAmzTargetGetDomain> =
  s.enumOf<XAmzTargetGetDomain>(XAmzTargetGetDomain);
