import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeAmazonLightsailLoadBalancersApiSchema,
  type IpAddressTypeAmazonLightsailLoadBalancersApi,
} from "./ip-address-type-amazon-lightsail-load-balancers-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateLoadBalancerRequest = {
  /** The name of your load balancer. */
  loadBalancerName: string;
  /** The instance port where you're creating your load balancer. */
  instancePort: number;
  /**
   * The path you provided to perform the load balancer health check. If you didn't specify a health
   * check path, Lightsail uses the root path of your website ("/"). You may want to specify a
   * custom health check path other than the root of your application if your home page loads slowly
   * or has a lot of media or scripting on it.
   */
  healthCheckPath?: string;
  /**
   * The name of the SSL/TLS certificate. If you specify certificateName, then certificateDomainName
   * is required (and vice-versa).
   */
  certificateName?: string;
  /**
   * The domain name with which your certificate is associated (example.com). If you specify
   * certificateDomainName, then certificateName is required (and vice-versa).
   */
  certificateDomainName?: string;
  /**
   * The optional alternative domains and subdomains to use with your SSL/TLS certificate
   * (www.example.com, example.com, m.example.com, blog.example.com).
   */
  certificateAlternativeNames?: string[];
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /**
   * The IP address type for the load balancer. The possible values are ipv4 for IPv4 only, ipv6 for
   * IPv6 only, and dualstack for IPv4 and IPv6. The default value is dualstack.
   */
  ipAddressType?: IpAddressTypeAmazonLightsailLoadBalancersApi;
  /**
   * The name of the TLS policy to apply to the load balancer. Use the GetLoadBalancerTlsPolicies
   * action to get a list of TLS policy names that you can specify. For more information about load
   * balancer TLS policies, see Configuring TLS security policies on your Amazon Lightsail load
   * balancers in the Amazon Lightsail Developer Guide.
   */
  tlsPolicyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoadBalancerRequestSchema: Schema<CreateLoadBalancerRequest> =
  s.object<CreateLoadBalancerRequest>(
    {
      loadBalancerName: s.string(),
      instancePort: s.int(),
      healthCheckPath: s.optional(s.string()),
      certificateName: s.optional(s.string()),
      certificateDomainName: s.optional(s.string()),
      certificateAlternativeNames: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeAmazonLightsailLoadBalancersApiSchema)),
      tlsPolicyName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
