import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonLightsailContainerServicesApiSchema,
  type CodeAmazonLightsailContainerServicesApi,
} from "./code-amazon-lightsail-container-services-api.js";

export type ContainerServiceStateDetail = {
  /**
   * The state code of the container service. The following state codes are possible: The following
   * state codes are possible if your container service is in a DEPLOYING or UPDATING state:
   * CREATING_SYSTEM_RESOURCES - The system resources for your container service are being created.
   * CREATING_NETWORK_INFRASTRUCTURE - The network infrastructure for your container service are
   * being created. PROVISIONING_CERTIFICATE - The SSL/TLS certificate for your container service is
   * being created. PROVISIONING_SERVICE - Your container service is being provisioned.
   * CREATING_DEPLOYMENT - Your deployment is being crea
   */
  code?: CodeAmazonLightsailContainerServicesApi;
  /**
   * A message that provides more information for the state code. The state detail is populated only
   * when a container service is in a PENDING, DEPLOYING, or UPDATING state.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceStateDetailSchema: Schema<ContainerServiceStateDetail> =
  s.object<ContainerServiceStateDetail>(
    {
      code: s.optional(s.lazy(() => codeAmazonLightsailContainerServicesApiSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
