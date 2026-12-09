import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDisks = {
  Lightsail20161128GetDisks: "Lightsail_20161128.GetDisks",
} as const;
export type XAmzTargetGetDisks = (typeof XAmzTargetGetDisks)[keyof typeof XAmzTargetGetDisks] | (string & {});

export const xAmzTargetGetDisksSchema: EnumSchema<XAmzTargetGetDisks> =
  s.enumOf<XAmzTargetGetDisks>(XAmzTargetGetDisks);
