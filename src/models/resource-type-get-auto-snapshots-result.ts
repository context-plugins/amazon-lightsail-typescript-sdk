import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type of the automatic snapshot. The possible values are Instance, and Disk. */
export const ResourceTypeGetAutoSnapshotsResult = {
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
export type ResourceTypeGetAutoSnapshotsResult =
  | (typeof ResourceTypeGetAutoSnapshotsResult)[keyof typeof ResourceTypeGetAutoSnapshotsResult]
  | (string & {});

export const resourceTypeGetAutoSnapshotsResultSchema: EnumSchema<ResourceTypeGetAutoSnapshotsResult> =
  s.enumOf<ResourceTypeGetAutoSnapshotsResult>(ResourceTypeGetAutoSnapshotsResult);
