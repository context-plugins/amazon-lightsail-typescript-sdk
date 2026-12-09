import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type (usually KeyPair). */
export const ResourceTypeAmazonLightsailKeypairsApi = {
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
export type ResourceTypeAmazonLightsailKeypairsApi =
  | (typeof ResourceTypeAmazonLightsailKeypairsApi)[keyof typeof ResourceTypeAmazonLightsailKeypairsApi]
  | (string & {});

export const resourceTypeAmazonLightsailKeypairsApiSchema: EnumSchema<ResourceTypeAmazonLightsailKeypairsApi> =
  s.enumOf<ResourceTypeAmazonLightsailKeypairsApi>(ResourceTypeAmazonLightsailKeypairsApi);
