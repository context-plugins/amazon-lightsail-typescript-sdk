import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state code of the container service. The following state codes are possible: The following
 * state codes are possible if your container service is in a DEPLOYING or UPDATING state:
 * CREATING_SYSTEM_RESOURCES - The system resources for your container service are being created.
 * CREATING_NETWORK_INFRASTRUCTURE - The network infrastructure for your container service are being
 * created. PROVISIONING_CERTIFICATE - The SSL/TLS certificate for your container service is being
 * created. PROVISIONING_SERVICE - Your container service is being provisioned. CREATING_DEPLOYMENT
 * - Your deployment is being crea
 */
export const CodeAmazonLightsailContainerServicesApi = {
  CreatingSystemResources: "CREATING_SYSTEM_RESOURCES",
  CreatingNetworkInfrastructure: "CREATING_NETWORK_INFRASTRUCTURE",
  ProvisioningCertificate: "PROVISIONING_CERTIFICATE",
  ProvisioningService: "PROVISIONING_SERVICE",
  CreatingDeployment: "CREATING_DEPLOYMENT",
  EvaluatingHealthCheck: "EVALUATING_HEALTH_CHECK",
  ActivatingDeployment: "ACTIVATING_DEPLOYMENT",
  CertificateLimitExceeded: "CERTIFICATE_LIMIT_EXCEEDED",
  UnknownError: "UNKNOWN_ERROR",
} as const;
export type CodeAmazonLightsailContainerServicesApi =
  | (typeof CodeAmazonLightsailContainerServicesApi)[keyof typeof CodeAmazonLightsailContainerServicesApi]
  | (string & {});

export const codeAmazonLightsailContainerServicesApiSchema: EnumSchema<CodeAmazonLightsailContainerServicesApi> =
  s.enumOf<CodeAmazonLightsailContainerServicesApi>(CodeAmazonLightsailContainerServicesApi);
