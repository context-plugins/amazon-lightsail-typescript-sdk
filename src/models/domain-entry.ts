import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainEntry = {
  /** The ID of the domain recordset entry. */
  id?: string;
  /** The name of the domain. */
  name?: string;
  /**
   * The target IP address (192.0.2.0), or AWS name server (ns-111.awsdns-22.com.). For Lightsail
   * load balancers, the value looks like
   * ab1234c56789c6b86aba6fb203d443bc-123456789.us-east-2.elb.amazonaws.com. For Lightsail
   * distributions, the value looks like exampled1182ne.cloudfront.net. For Lightsail container
   * services, the value looks like
   * container-service-1.example23scljs.us-west-2.cs.amazonlightsail.com. Be sure to also set
   * isAlias to true when setting up an A record for a Lightsail load balancer, distribution, or
   * container service.
   */
  target?: string;
  /**
   * When true, specifies whether the domain entry is an alias used by the Lightsail load balancer,
   * Lightsail container service, Lightsail content delivery network (CDN) distribution, or another
   * Amazon Web Services resource. You can include an alias (A type) record in your request, which
   * points to the DNS name of a load balancer, container service, CDN distribution, or other Amazon
   * Web Services resource and routes traffic to that resource.
   */
  isAlias?: boolean;
  /**
   * The type of domain entry, such as address for IPv4 (A), address for IPv6 (AAAA), canonical name
   * (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator
   * (SRV), or text (TXT). The following domain entry types can be used: A AAAA CNAME MX NS SOA SRV
   * TXT
   */
  type?: string;
  /**
   * (Discontinued) The options for the domain entry. In releases prior to November 29, 2017, this
   * parameter was not included in the API response. It is now discontinued.
   */
  options?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainEntrySchema: Schema<DomainEntry> = s.object<DomainEntry>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    target: s.optional(s.string()),
    isAlias: s.optional(s.boolean()),
    type: s.optional(s.string()),
    options: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
