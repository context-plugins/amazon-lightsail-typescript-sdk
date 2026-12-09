import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUnpeerVpc = {
  Lightsail20161128UnpeerVpc: "Lightsail_20161128.UnpeerVpc",
} as const;
export type XAmzTargetUnpeerVpc =
  | (typeof XAmzTargetUnpeerVpc)[keyof typeof XAmzTargetUnpeerVpc]
  | (string & {});

export const xAmzTargetUnpeerVpcSchema: EnumSchema<XAmzTargetUnpeerVpc> =
  s.enumOf<XAmzTargetUnpeerVpc>(XAmzTargetUnpeerVpc);
