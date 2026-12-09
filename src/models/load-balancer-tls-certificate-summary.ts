import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoadBalancerTlsCertificateSummary = {
  /** The name of the SSL/TLS certificate. */
  name?: string;
  /** When true, the SSL/TLS certificate is attached to the Lightsail load balancer. */
  isAttached?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsCertificateSummarySchema: Schema<LoadBalancerTlsCertificateSummary> =
  s.object<LoadBalancerTlsCertificateSummary>(
    {
      name: s.optional(s.string()),
      isAttached: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
