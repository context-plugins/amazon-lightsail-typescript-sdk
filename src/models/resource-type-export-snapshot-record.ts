import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Lightsail resource type (ExportSnapshotRecord). */
export const ResourceTypeExportSnapshotRecord = {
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
export type ResourceTypeExportSnapshotRecord =
  | (typeof ResourceTypeExportSnapshotRecord)[keyof typeof ResourceTypeExportSnapshotRecord]
  | (string & {});

export const resourceTypeExportSnapshotRecordSchema: EnumSchema<ResourceTypeExportSnapshotRecord> =
  s.enumOf<ResourceTypeExportSnapshotRecord>(ResourceTypeExportSnapshotRecord);
