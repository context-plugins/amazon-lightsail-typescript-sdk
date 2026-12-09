import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLoadBalancerTlsCertificateRequest = {
  /** The load balancer name. */
  loadBalancerName: string;
  /** The SSL/TLS certificate name. */
  certificateName: string;
  /**
   * When true, forces the deletion of an SSL/TLS certificate. There can be two certificates
   * associated with a Lightsail load balancer: the primary and the backup. The force parameter is
   * required when the primary SSL/TLS certificate is in use by an instance attached to the load
   * balancer.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLoadBalancerTlsCertificateRequestSchema: Schema<DeleteLoadBalancerTlsCertificateRequest> =
  s.object<DeleteLoadBalancerTlsCertificateRequest>(
    {
      loadBalancerName: s.string(),
      certificateName: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
