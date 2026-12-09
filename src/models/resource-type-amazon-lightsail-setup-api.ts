import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Lightsail resource type. For example, Instance. */
export const ResourceTypeAmazonLightsailSetupApi = {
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
export type ResourceTypeAmazonLightsailSetupApi =
  | (typeof ResourceTypeAmazonLightsailSetupApi)[keyof typeof ResourceTypeAmazonLightsailSetupApi]
  | (string & {});

export const resourceTypeAmazonLightsailSetupApiSchema: EnumSchema<ResourceTypeAmazonLightsailSetupApi> =
  s.enumOf<ResourceTypeAmazonLightsailSetupApi>(ResourceTypeAmazonLightsailSetupApi);
