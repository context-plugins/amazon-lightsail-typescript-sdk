import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Lightsail resource type of the resource being monitored. Instances, load balancers, and
 * relational databases are the only Lightsail resources that can currently be monitored by alarms.
 */
export const ResourceTypeMonitoredResourceInfo = {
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
export type ResourceTypeMonitoredResourceInfo =
  | (typeof ResourceTypeMonitoredResourceInfo)[keyof typeof ResourceTypeMonitoredResourceInfo]
  | (string & {});

export const resourceTypeMonitoredResourceInfoSchema: EnumSchema<ResourceTypeMonitoredResourceInfo> =
  s.enumOf<ResourceTypeMonitoredResourceInfo>(ResourceTypeMonitoredResourceInfo);
