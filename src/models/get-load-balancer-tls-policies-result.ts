import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerTlsPolicySchema, type LoadBalancerTlsPolicy } from "./load-balancer-tls-policy.js";

export type GetLoadBalancerTlsPoliciesResult = {
  /** An array of objects that describe the TLS security policies that are available. */
  tlsPolicies?: LoadBalancerTlsPolicy[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetLoadBalancerTlsPolicies request and specify the next page token using the pageToken
   * parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancerTlsPoliciesResultSchema: Schema<GetLoadBalancerTlsPoliciesResult> =
  s.object<GetLoadBalancerTlsPoliciesResult>(
    {
      tlsPolicies: s.optional(s.array(s.lazy(() => loadBalancerTlsPolicySchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
