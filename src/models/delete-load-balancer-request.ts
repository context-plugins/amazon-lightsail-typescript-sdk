import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLoadBalancerRequest = {
  /** The name of the load balancer you want to delete. */
  loadBalancerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLoadBalancerRequestSchema: Schema<DeleteLoadBalancerRequest> =
  s.object<DeleteLoadBalancerRequest>(
    {
      loadBalancerName: s.string(),
    },
    { additionalProperties: s.json() },
  );
