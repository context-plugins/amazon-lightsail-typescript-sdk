import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loadBalancerTlsCertificateSchema,
  type LoadBalancerTlsCertificate,
} from "./load-balancer-tls-certificate.js";

export type GetLoadBalancerTlsCertificatesResult = {
  /** An array of LoadBalancerTlsCertificate objects describing your SSL/TLS certificates. */
  tlsCertificates?: LoadBalancerTlsCertificate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoadBalancerTlsCertificatesResultSchema: Schema<GetLoadBalancerTlsCertificatesResult> =
  s.object<GetLoadBalancerTlsCertificatesResult>(
    {
      tlsCertificates: s.optional(s.array(s.lazy(() => loadBalancerTlsCertificateSchema))),
    },
    { additionalProperties: s.json() },
  );
