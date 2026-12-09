import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The power specification for the container service. The power specifies the amount of memory,
 * vCPUs, and base monthly cost of each node of the container service. The power and scale of a
 * container service makes up its configured capacity. To determine the monthly price of your
 * container service, multiply the base price of the power with the scale (the number of nodes) of
 * the service. Use the GetContainerServicePowers action to get a list of power options that you can
 * specify using this parameter, and their base monthly cost.
 */
export const PowerCreateContainerServiceRequest = {
  Nano: "nano",
  Micro: "micro",
  Small: "small",
  Medium: "medium",
  Large: "large",
  Xlarge: "xlarge",
} as const;
export type PowerCreateContainerServiceRequest =
  | (typeof PowerCreateContainerServiceRequest)[keyof typeof PowerCreateContainerServiceRequest]
  | (string & {});

export const powerCreateContainerServiceRequestSchema: EnumSchema<PowerCreateContainerServiceRequest> =
  s.enumOf<PowerCreateContainerServiceRequest>(PowerCreateContainerServiceRequest);
