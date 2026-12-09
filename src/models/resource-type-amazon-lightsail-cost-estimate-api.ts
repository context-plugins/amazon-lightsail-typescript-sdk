import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource the budget will track. */
export const ResourceTypeAmazonLightsailCostEstimateApi = {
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
export type ResourceTypeAmazonLightsailCostEstimateApi =
  | (typeof ResourceTypeAmazonLightsailCostEstimateApi)[keyof typeof ResourceTypeAmazonLightsailCostEstimateApi]
  | (string & {});

export const resourceTypeAmazonLightsailCostEstimateApiSchema: EnumSchema<ResourceTypeAmazonLightsailCostEstimateApi> =
  s.enumOf<ResourceTypeAmazonLightsailCostEstimateApi>(ResourceTypeAmazonLightsailCostEstimateApi);
