import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";
import {
  resourceTypeSetIpAddressTypeRequestSchema,
  type ResourceTypeSetIpAddressTypeRequest,
} from "./resource-type-set-ip-address-type-request.js";

export type SetIpAddressTypeRequest = {
  /**
   * The resource type. The resource values are Distribution, Instance, and LoadBalancer.
   * Distribution-related APIs are available only in the N. Virginia (us-east-1) Amazon Web Services
   * Region. Set your Amazon Web Services Region configuration to us-east-1 to create, view, or edit
   * distributions.
   */
  resourceType: ResourceTypeSetIpAddressTypeRequest;
  /** The name of the resource for which to set the IP address type. */
  resourceName: string;
  /**
   * The IP address type to set for the specified resource. The possible values are ipv4 for IPv4
   * only, ipv6 for IPv6 only, and dualstack for IPv4 and IPv6.
   */
  ipAddressType: IpAddressType;
  /**
   * Required parameter to accept the instance bundle update when changing to, and from, IPv6-only.
   * An instance bundle will change when switching from dual-stack or ipv4, to ipv6. It also changes
   * when switching from ipv6, to dual-stack or ipv4. You must include this parameter in the command
   * to update the bundle. For example, if you switch from dual-stack to ipv6, the bundle will be
   * updated, and billing for the IPv6-only instance bundle begins immediately.
   */
  acceptBundleUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setIpAddressTypeRequestSchema: Schema<SetIpAddressTypeRequest> =
  s.object<SetIpAddressTypeRequest>(
    {
      resourceType: resourceTypeSetIpAddressTypeRequestSchema,
      resourceName: s.string(),
      ipAddressType: ipAddressTypeSchema,
      acceptBundleUpdate: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
