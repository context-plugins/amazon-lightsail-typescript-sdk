import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutInstancePublicPorts = {
  Lightsail20161128PutInstancePublicPorts: "Lightsail_20161128.PutInstancePublicPorts",
} as const;
export type XAmzTargetPutInstancePublicPorts =
  | (typeof XAmzTargetPutInstancePublicPorts)[keyof typeof XAmzTargetPutInstancePublicPorts]
  | (string & {});

export const xAmzTargetPutInstancePublicPortsSchema: EnumSchema<XAmzTargetPutInstancePublicPorts> =
  s.enumOf<XAmzTargetPutInstancePublicPorts>(XAmzTargetPutInstancePublicPorts);
