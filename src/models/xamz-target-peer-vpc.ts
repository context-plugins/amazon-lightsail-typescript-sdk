import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPeerVpc = {
  Lightsail20161128PeerVpc: "Lightsail_20161128.PeerVpc",
} as const;
export type XAmzTargetPeerVpc = (typeof XAmzTargetPeerVpc)[keyof typeof XAmzTargetPeerVpc] | (string & {});

export const xAmzTargetPeerVpcSchema: EnumSchema<XAmzTargetPeerVpc> =
  s.enumOf<XAmzTargetPeerVpc>(XAmzTargetPeerVpc);
