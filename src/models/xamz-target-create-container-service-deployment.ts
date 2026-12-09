import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateContainerServiceDeployment = {
  Lightsail20161128CreateContainerServiceDeployment: "Lightsail_20161128.CreateContainerServiceDeployment",
} as const;
export type XAmzTargetCreateContainerServiceDeployment =
  | (typeof XAmzTargetCreateContainerServiceDeployment)[keyof typeof XAmzTargetCreateContainerServiceDeployment]
  | (string & {});

export const xAmzTargetCreateContainerServiceDeploymentSchema: EnumSchema<XAmzTargetCreateContainerServiceDeployment> =
  s.enumOf<XAmzTargetCreateContainerServiceDeployment>(XAmzTargetCreateContainerServiceDeployment);
