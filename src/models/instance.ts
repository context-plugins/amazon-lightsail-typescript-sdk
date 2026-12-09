import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnSchema, type AddOn } from "./add-on.js";
import { instanceHardwareSchema, type InstanceHardware } from "./instance-hardware.js";
import { instanceHealthStatusSchema, type InstanceHealthStatus } from "./instance-health-status.js";
import { instanceMetadataOptionsSchema, type InstanceMetadataOptions } from "./instance-metadata-options.js";
import { instanceNetworkingSchema, type InstanceNetworking } from "./instance-networking.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";
import { ipAddressTypeInstanceSchema, type IpAddressTypeInstance } from "./ip-address-type-instance.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceTypeInstanceSchema, type ResourceTypeInstance } from "./resource-type-instance.js";
import { tagSchema, type Tag } from "./tag.js";

export type Instance = {
  /** The name the user gave the instance (Amazon_Linux_2023-1). */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the instance
   * (arn:aws:lightsail:us-east-2:123456789101:Instance/244ad76f-8aad-4741-809f-12345EXAMPLE).
   */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The timestamp when the instance was created (1479734909.17) in Unix time format. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The type of resource (usually Instance). */
  resourceType?: ResourceTypeInstance;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The blueprint ID (amazon_linux_2023). */
  blueprintId?: string;
  /** The friendly name of the blueprint (Amazon Linux 2023). */
  blueprintName?: string;
  /** The bundle for the instance (micro_x_x). */
  bundleId?: string;
  /** An array of objects representing the add-ons enabled on the instance. */
  addOns?: AddOn[];
  /** A Boolean value indicating whether this instance has a static IP assigned to it. */
  isStaticIp?: boolean;
  /** The private IP address of the instance. */
  privateIpAddress?: string;
  /** The public IP address of the instance. */
  publicIpAddress?: string;
  /** The IPv6 addresses of the instance. */
  ipv6Addresses?: string[];
  /**
   * The IP address type of the instance. The possible values are ipv4 for IPv4 only, ipv6 for IPv6
   * only, and dualstack for IPv4 and IPv6.
   */
  ipAddressType?: IpAddressTypeInstance;
  hardware?: InstanceHardware;
  networking?: InstanceNetworking;
  state?: InstanceState;
  /** The user name for connecting to the instance (ec2-user). */
  username?: string;
  /** The name of the SSH key being used to connect to the instance (LightsailDefaultKeyPair). */
  sshKeyName?: string;
  metadataOptions?: InstanceMetadataOptions;
  instanceStatus?: InstanceHealthStatus;
  systemStatus?: InstanceHealthStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeInstanceSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    blueprintId: s.optional(s.string()),
    blueprintName: s.optional(s.string()),
    bundleId: s.optional(s.string()),
    addOns: s.optional(s.array(s.lazy(() => addOnSchema))),
    isStaticIp: s.optional(s.boolean()),
    privateIpAddress: s.optional(s.string()),
    publicIpAddress: s.optional(s.string()),
    ipv6Addresses: s.optional(s.array(s.string())),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeInstanceSchema)),
    hardware: s.optional(s.lazy(() => instanceHardwareSchema)),
    networking: s.optional(s.lazy(() => instanceNetworkingSchema)),
    state: s.optional(s.lazy(() => instanceStateSchema)),
    username: s.optional(s.string()),
    sshKeyName: s.optional(s.string()),
    metadataOptions: s.optional(s.lazy(() => instanceMetadataOptionsSchema)),
    instanceStatus: s.optional(s.lazy(() => instanceHealthStatusSchema)),
    systemStatus: s.optional(s.lazy(() => instanceHealthStatusSchema)),
  },
  { additionalProperties: s.json() },
);
