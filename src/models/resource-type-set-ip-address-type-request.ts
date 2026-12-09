import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type. The resource values are Distribution, Instance, and LoadBalancer.
 * Distribution-related APIs are available only in the N. Virginia (us-east-1) Amazon Web Services
 * Region. Set your Amazon Web Services Region configuration to us-east-1 to create, view, or edit
 * distributions.
 */
export const ResourceTypeSetIpAddressTypeRequest = {
  ContainerService: "ContainerService",
  Instance: "Instance",
  StaticIp: "StaticIp",
  KeyPair: "KeyPair",
  InstanceSnapshot: "InstanceSnapshot",
  Domain: "Domain",
  PeeredVpc: "PeeredVpc",
  LoadBalancer: "LoadBalancer",
  LoadBalancerTlsCertificate: "LoadBalancerTlsCertificate",
  Disk: "Disk",
  DiskSnapshot: "DiskSnapshot",
  RelationalDatabase: "RelationalDatabase",
  RelationalDatabaseSnapshot: "RelationalDatabaseSnapshot",
  ExportSnapshotRecord: "ExportSnapshotRecord",
  CloudFormationStackRecord: "CloudFormationStackRecord",
  Alarm: "Alarm",
  ContactMethod: "ContactMethod",
  Distribution: "Distribution",
  Certificate: "Certificate",
  Bucket: "Bucket",
} as const;
export type ResourceTypeSetIpAddressTypeRequest =
  | (typeof ResourceTypeSetIpAddressTypeRequest)[keyof typeof ResourceTypeSetIpAddressTypeRequest]
  | (string & {});

export const resourceTypeSetIpAddressTypeRequestSchema: EnumSchema<ResourceTypeSetIpAddressTypeRequest> =
  s.enumOf<ResourceTypeSetIpAddressTypeRequest>(ResourceTypeSetIpAddressTypeRequest);
