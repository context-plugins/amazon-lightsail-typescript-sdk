import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type (LoadBalancerTlsCertificate). Instance - A Lightsail instance (a virtual
 * private server) StaticIp - A static IP address KeyPair - The key pair used to connect to a
 * Lightsail instance InstanceSnapshot - A Lightsail instance snapshot Domain - A DNS zone PeeredVpc
 * - A peered VPC LoadBalancer - A Lightsail load balancer LoadBalancerTlsCertificate - An SSL/TLS
 * certificate associated with a Lightsail load balancer Disk - A Lightsail block storage disk
 * DiskSnapshot - A block storage disk snapshot
 */
export const ResourceTypeLoadBalancerTlsCertificate = {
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
export type ResourceTypeLoadBalancerTlsCertificate =
  | (typeof ResourceTypeLoadBalancerTlsCertificate)[keyof typeof ResourceTypeLoadBalancerTlsCertificate]
  | (string & {});

export const resourceTypeLoadBalancerTlsCertificateSchema: EnumSchema<ResourceTypeLoadBalancerTlsCertificate> =
  s.enumOf<ResourceTypeLoadBalancerTlsCertificate>(ResourceTypeLoadBalancerTlsCertificate);
