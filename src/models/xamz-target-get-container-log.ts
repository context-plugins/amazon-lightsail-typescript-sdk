import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerLog = {
  Lightsail20161128GetContainerLog: "Lightsail_20161128.GetContainerLog",
} as const;
export type XAmzTargetGetContainerLog =
  | (typeof XAmzTargetGetContainerLog)[keyof typeof XAmzTargetGetContainerLog]
  | (string & {});

export const xAmzTargetGetContainerLogSchema: EnumSchema<XAmzTargetGetContainerLog> =
  s.enumOf<XAmzTargetGetContainerLog>(XAmzTargetGetContainerLog);
