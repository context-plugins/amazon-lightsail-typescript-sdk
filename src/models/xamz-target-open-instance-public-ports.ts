import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetOpenInstancePublicPorts = {
  Lightsail20161128OpenInstancePublicPorts: "Lightsail_20161128.OpenInstancePublicPorts",
} as const;
export type XAmzTargetOpenInstancePublicPorts =
  | (typeof XAmzTargetOpenInstancePublicPorts)[keyof typeof XAmzTargetOpenInstancePublicPorts]
  | (string & {});

export const xAmzTargetOpenInstancePublicPortsSchema: EnumSchema<XAmzTargetOpenInstancePublicPorts> =
  s.enumOf<XAmzTargetOpenInstancePublicPorts>(XAmzTargetOpenInstancePublicPorts);
