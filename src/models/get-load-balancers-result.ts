import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";

export type GetLoadBalancersResult = {
  /** An array of LoadBalancer objects describing your load balancers. */
  loadBalancers?: LoadBalancer[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetLoadBalancers request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancersResultSchema: Schema<GetLoadBalancersResult> = s.object<GetLoadBalancersResult>(
  {
    loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
