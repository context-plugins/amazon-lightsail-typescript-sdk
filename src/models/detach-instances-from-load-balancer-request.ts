import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachInstancesFromLoadBalancerRequest = {
  /** The name of the Lightsail load balancer. */
  loadBalancerName: string;
  /**
   * An array of strings containing the names of the instances you want to detach from the load
   * balancer.
   */
  instanceNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachInstancesFromLoadBalancerRequestSchema: Schema<DetachInstancesFromLoadBalancerRequest> =
  s.object<DetachInstancesFromLoadBalancerRequest>(
    {
      loadBalancerName: s.string(),
      instanceNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
