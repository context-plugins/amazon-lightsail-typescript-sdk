import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachInstancesToLoadBalancerRequest = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /**
   * An array of strings representing the instance name(s) you want to attach to your load balancer.
   * An instance must be running before you can attach it to your load balancer. There are no
   * additional limits on the number of instances you can attach to your load balancer, aside from
   * the limit of Lightsail instances you can create in your account (20).
   */
  instanceNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachInstancesToLoadBalancerRequestSchema: Schema<AttachInstancesToLoadBalancerRequest> =
  s.object<AttachInstancesToLoadBalancerRequest>(
    {
      loadBalancerName: s.string(),
      instanceNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
