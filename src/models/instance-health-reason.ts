import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * More information about the instance health. If the instanceHealth is healthy, then an
 * instanceHealthReason value is not provided. If instanceHealth is initial, the
 * instanceHealthReason value can be one of the following: Lb.RegistrationInProgress - The target
 * instance is in the process of being registered with the load balancer. Lb.InitialHealthChecking -
 * The Lightsail load balancer is still sending the target instance the minimum number of health
 * checks required to determine its health status. If instanceHealth is unhealthy, the
 * instanceHealthReason value can be one of the following: Instance.
 */
export const InstanceHealthReason = {
  LbRegistrationInProgress: "Lb.RegistrationInProgress",
  LbInitialHealthChecking: "Lb.InitialHealthChecking",
  LbInternalError: "Lb.InternalError",
  InstanceResponseCodeMismatch: "Instance.ResponseCodeMismatch",
  InstanceTimeout: "Instance.Timeout",
  InstanceFailedHealthChecks: "Instance.FailedHealthChecks",
  InstanceNotRegistered: "Instance.NotRegistered",
  InstanceNotInUse: "Instance.NotInUse",
  InstanceDeregistrationInProgress: "Instance.DeregistrationInProgress",
  InstanceInvalidState: "Instance.InvalidState",
  InstanceIpUnusable: "Instance.IpUnusable",
} as const;
export type InstanceHealthReason =
  | (typeof InstanceHealthReason)[keyof typeof InstanceHealthReason]
  | (string & {});

export const instanceHealthReasonSchema: EnumSchema<InstanceHealthReason> =
  s.enumOf<InstanceHealthReason>(InstanceHealthReason);
