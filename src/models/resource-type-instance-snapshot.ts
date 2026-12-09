import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource (usually InstanceSnapshot). */
export const ResourceTypeInstanceSnapshot = {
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
export type ResourceTypeInstanceSnapshot =
  | (typeof ResourceTypeInstanceSnapshot)[keyof typeof ResourceTypeInstanceSnapshot]
  | (string & {});

export const resourceTypeInstanceSnapshotSchema: EnumSchema<ResourceTypeInstanceSnapshot> =
  s.enumOf<ResourceTypeInstanceSnapshot>(ResourceTypeInstanceSnapshot);
