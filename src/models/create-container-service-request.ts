import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceDeploymentRequestSchema,
  type ContainerServiceDeploymentRequest,
} from "./container-service-deployment-request.js";
import {
  powerCreateContainerServiceRequestSchema,
  type PowerCreateContainerServiceRequest,
} from "./power-create-container-service-request.js";
import {
  privateRegistryAccessRequestSchema,
  type PrivateRegistryAccessRequest,
} from "./private-registry-access-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateContainerServiceRequest = {
  /**
   * The name for the container service. The name that you specify for your container service will
   * make up part of its default domain. The default domain of a container service is typically
   * https://...cs.amazonlightsail.com. If the name of your container service is
   * container-service-1, and it's located in the US East (Ohio) Amazon Web Services Region
   * (us-east-2), then the domain for your container service will be like the following example:
   * https://container-service-1.ur4EXAMPLE2uq.us-east-2.cs.amazonlightsail.com The following are
   * the requirements for container service names: Must be unique within
   */
  serviceName: string;
  /**
   * The power specification for the container service. The power specifies the amount of memory,
   * vCPUs, and base monthly cost of each node of the container service. The power and scale of a
   * container service makes up its configured capacity. To determine the monthly price of your
   * container service, multiply the base price of the power with the scale (the number of nodes) of
   * the service. Use the GetContainerServicePowers action to get a list of power options that you
   * can specify using this parameter, and their base monthly cost.
   */
  power: PowerCreateContainerServiceRequest;
  /**
   * The scale specification for the container service. The scale specifies the allocated compute
   * nodes of the container service. The power and scale of a container service makes up its
   * configured capacity. To determine the monthly price of your container service, multiply the
   * base price of the power with the scale (the number of nodes) of the service.
   */
  scale: number;
  /**
   * The tag keys and optional values to add to the container service during create. Use the
   * TagResource action to tag a resource after it's created. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /**
   * The public domain names to use with the container service, such as example.com and
   * www.example.com. You can specify up to four public domain names for a container service. The
   * domain names that you specify are used when you create a deployment with a container configured
   * as the public endpoint of your container service. If you don't specify public domain names,
   * then you can use the default domain of the container service. You must create and validate an
   * SSL/TLS certificate before you can use public domain names with your container service. Use the
   * CreateCertificate action to create a certifica
   */
  publicDomainNames?: Record<string, unknown>;
  deployment?: ContainerServiceDeploymentRequest;
  privateRegistryAccess?: PrivateRegistryAccessRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerServiceRequestSchema: Schema<CreateContainerServiceRequest> =
  s.object<CreateContainerServiceRequest>(
    {
      serviceName: s.string(),
      power: powerCreateContainerServiceRequestSchema,
      scale: s.int(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      publicDomainNames: s.optional(s.record(s.string(), s.unknown())),
      deployment: s.optional(s.lazy(() => containerServiceDeploymentRequestSchema)),
      privateRegistryAccess: s.optional(s.lazy(() => privateRegistryAccessRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
