import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateLoadBalancerTlsCertificateRequest = {
  /** The load balancer name where you want to create the SSL/TLS certificate. */
  loadBalancerName: string;
  /**
   * The SSL/TLS certificate name. You can have up to 10 certificates in your account at one time.
   * Each Lightsail load balancer can have up to 2 certificates associated with it at one time.
   * There is also an overall limit to the number of certificates that can be issue in a 365-day
   * period. For more information, see Limits.
   */
  certificateName: string;
  /** The domain name (example.com) for your SSL/TLS certificate. */
  certificateDomainName: string;
  /**
   * An array of strings listing alternative domains and subdomains for your SSL/TLS certificate.
   * Lightsail will de-dupe the names for you. You can have a maximum of 9 alternative names (in
   * addition to the 1 primary domain). We do not support wildcards (*.example.com).
   */
  certificateAlternativeNames?: string[];
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoadBalancerTlsCertificateRequestSchema: Schema<CreateLoadBalancerTlsCertificateRequest> =
  s.object<CreateLoadBalancerTlsCertificateRequest>(
    {
      loadBalancerName: s.string(),
      certificateName: s.string(),
      certificateDomainName: s.string(),
      certificateAlternativeNames: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
