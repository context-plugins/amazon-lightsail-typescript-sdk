import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";

export type GetLoadBalancerResult = {
  loadBalancer?: LoadBalancer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancerResultSchema: Schema<GetLoadBalancerResult> = s.object<GetLoadBalancerResult>(
  {
    loadBalancer: s.optional(s.lazy(() => loadBalancerSchema)),
  },
  { additionalProperties: s.json() },
);
