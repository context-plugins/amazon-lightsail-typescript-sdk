import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of your load balancer. Valid values are below. */
export const StateAmazonLightsailLoadBalancersApi = {
  Active: "active",
  Provisioning: "provisioning",
  ActiveImpaired: "active_impaired",
  Failed: "failed",
  Unknown: "unknown",
} as const;
export type StateAmazonLightsailLoadBalancersApi =
  | (typeof StateAmazonLightsailLoadBalancersApi)[keyof typeof StateAmazonLightsailLoadBalancersApi]
  | (string & {});

export const stateAmazonLightsailLoadBalancersApiSchema: EnumSchema<StateAmazonLightsailLoadBalancersApi> =
  s.enumOf<StateAmazonLightsailLoadBalancersApi>(StateAmazonLightsailLoadBalancersApi);
