import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerServiceDeployments = {
  Lightsail20161128GetContainerServiceDeployments: "Lightsail_20161128.GetContainerServiceDeployments",
} as const;
export type XAmzTargetGetContainerServiceDeployments =
  | (typeof XAmzTargetGetContainerServiceDeployments)[keyof typeof XAmzTargetGetContainerServiceDeployments]
  | (string & {});

export const xAmzTargetGetContainerServiceDeploymentsSchema: EnumSchema<XAmzTargetGetContainerServiceDeployments> =
  s.enumOf<XAmzTargetGetContainerServiceDeployments>(XAmzTargetGetContainerServiceDeployments);
