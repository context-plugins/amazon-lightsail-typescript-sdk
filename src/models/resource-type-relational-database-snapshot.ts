import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Lightsail resource type. */
export const ResourceTypeRelationalDatabaseSnapshot = {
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
export type ResourceTypeRelationalDatabaseSnapshot =
  | (typeof ResourceTypeRelationalDatabaseSnapshot)[keyof typeof ResourceTypeRelationalDatabaseSnapshot]
  | (string & {});

export const resourceTypeRelationalDatabaseSnapshotSchema: EnumSchema<ResourceTypeRelationalDatabaseSnapshot> =
  s.enumOf<ResourceTypeRelationalDatabaseSnapshot>(ResourceTypeRelationalDatabaseSnapshot);
