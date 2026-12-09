import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceHealthSummarySchema, type InstanceHealthSummary } from "./instance-health-summary.js";
import {
  ipAddressTypeLoadBalancerSchema,
  type IpAddressTypeLoadBalancer,
} from "./ip-address-type-load-balancer.js";
import {
  loadBalancerTlsCertificateSummarySchema,
  type LoadBalancerTlsCertificateSummary,
} from "./load-balancer-tls-certificate-summary.js";
import {
  protocolAmazonLightsailLoadBalancersApiSchema,
  type ProtocolAmazonLightsailLoadBalancersApi,
} from "./protocol-amazon-lightsail-load-balancers-api.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeLoadBalancerSchema,
  type ResourceTypeLoadBalancer,
} from "./resource-type-load-balancer.js";
import {
  stateAmazonLightsailLoadBalancersApiSchema,
  type StateAmazonLightsailLoadBalancersApi,
} from "./state-amazon-lightsail-load-balancers-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type LoadBalancer = {
  /** The name of the load balancer (my-load-balancer). */
  name?: string;
  /** The Amazon Resource Name (ARN) of the load balancer. */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about your
   * Lightsail load balancer. This code enables our support team to look up your Lightsail
   * information more easily.
   */
  supportCode?: string;
  /** The date when your load balancer was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The resource type (LoadBalancer. */
  resourceType?: ResourceTypeLoadBalancer;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The DNS name of your Lightsail load balancer. */
  dnsName?: string;
  /** The status of your load balancer. Valid values are below. */
  state?: StateAmazonLightsailLoadBalancersApi;
  /**
   * The protocol you have enabled for your load balancer. Valid values are below. You can't just
   * have HTTP_HTTPS, but you can have just HTTP.
   */
  protocol?: ProtocolAmazonLightsailLoadBalancersApi;
  /**
   * An array of public port settings for your load balancer. For HTTP, use port 80. For HTTPS, use
   * port 443.
   */
  publicPorts?: number[];
  /**
   * The path you specified to perform your health checks. If no path is specified, the load
   * balancer tries to make a request to the default (root) page.
   */
  healthCheckPath?: string;
  /**
   * The port where the load balancer will direct traffic to your Lightsail instances. For HTTP
   * traffic, it's port 80. For HTTPS traffic, it's port 443.
   */
  instancePort?: number;
  /** An array of InstanceHealthSummary objects describing the health of the load balancer. */
  instanceHealthSummary?: InstanceHealthSummary[];
  /**
   * An array of LoadBalancerTlsCertificateSummary objects that provide additional information about
   * the SSL/TLS certificates. For example, if true, the certificate is attached to the load
   * balancer.
   */
  tlsCertificateSummaries?: LoadBalancerTlsCertificateSummary[];
  /**
   * A string to string map of the configuration options for your load balancer. Valid values are
   * listed below.
   */
  configurationOptions?: Record<string, string>;
  /**
   * The IP address type of the load balancer. The possible values are ipv4 for IPv4 only, ipv6 for
   * IPv6 only, and dualstack for IPv4 and IPv6.
   */
  ipAddressType?: IpAddressTypeLoadBalancer;
  /** A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer. */
  httpsRedirectionEnabled?: boolean;
  /** The name of the TLS security policy for the load balancer. */
  tlsPolicyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerSchema: Schema<LoadBalancer> = s.object<LoadBalancer>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeLoadBalancerSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    dnsName: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonLightsailLoadBalancersApiSchema)),
    protocol: s.optional(s.lazy(() => protocolAmazonLightsailLoadBalancersApiSchema)),
    publicPorts: s.optional(s.array(s.int())),
    healthCheckPath: s.optional(s.string()),
    instancePort: s.optional(s.int()),
    instanceHealthSummary: s.optional(s.array(s.lazy(() => instanceHealthSummarySchema))),
    tlsCertificateSummaries: s.optional(s.array(s.lazy(() => loadBalancerTlsCertificateSummarySchema))),
    configurationOptions: s.optional(s.record(s.string(), s.string())),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeLoadBalancerSchema)),
    httpsRedirectionEnabled: s.optional(s.boolean()),
    tlsPolicyName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
