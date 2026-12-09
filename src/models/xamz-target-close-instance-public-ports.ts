import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCloseInstancePublicPorts = {
  Lightsail20161128CloseInstancePublicPorts: "Lightsail_20161128.CloseInstancePublicPorts",
} as const;
export type XAmzTargetCloseInstancePublicPorts =
  | (typeof XAmzTargetCloseInstancePublicPorts)[keyof typeof XAmzTargetCloseInstancePublicPorts]
  | (string & {});

export const xAmzTargetCloseInstancePublicPortsSchema: EnumSchema<XAmzTargetCloseInstancePublicPorts> =
  s.enumOf<XAmzTargetCloseInstancePublicPorts>(XAmzTargetCloseInstancePublicPorts);
