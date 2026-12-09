import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLoadBalancerTlsCertificatesRequest = {
  /** The name of the load balancer you associated with your SSL/TLS certificate. */
  loadBalancerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancerTlsCertificatesRequestSchema: Schema<GetLoadBalancerTlsCertificatesRequest> =
  s.object<GetLoadBalancerTlsCertificatesRequest>(
    {
      loadBalancerName: s.string(),
    },
    { additionalProperties: s.json() },
  );
