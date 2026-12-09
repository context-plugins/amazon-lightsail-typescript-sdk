import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDomain = {
  Lightsail20161128DeleteDomain: "Lightsail_20161128.DeleteDomain",
} as const;
export type XAmzTargetDeleteDomain =
  | (typeof XAmzTargetDeleteDomain)[keyof typeof XAmzTargetDeleteDomain]
  | (string & {});

export const xAmzTargetDeleteDomainSchema: EnumSchema<XAmzTargetDeleteDomain> =
  s.enumOf<XAmzTargetDeleteDomain>(XAmzTargetDeleteDomain);
