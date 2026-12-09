import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachLoadBalancerTlsCertificateRequest = {
  /** The name of the load balancer to which you want to associate the SSL/TLS certificate. */
  loadBalancerName: string;
  /** The name of your SSL/TLS certificate. */
  certificateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachLoadBalancerTlsCertificateRequestSchema: Schema<AttachLoadBalancerTlsCertificateRequest> =
  s.object<AttachLoadBalancerTlsCertificateRequest>(
    {
      loadBalancerName: s.string(),
      certificateName: s.string(),
    },
    { additionalProperties: s.json() },
  );
