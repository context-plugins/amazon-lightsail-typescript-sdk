import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLoadBalancerRequest = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancerRequestSchema: Schema<GetLoadBalancerRequest> = s.object<GetLoadBalancerRequest>(
  {
    loadBalancerName: s.string(),
  },
  { additionalProperties: s.json() },
);
