import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  powerUpdateContainerServiceRequestSchema,
  type PowerUpdateContainerServiceRequest,
} from "./power-update-container-service-request.js";
import {
  privateRegistryAccessRequestSchema,
  type PrivateRegistryAccessRequest,
} from "./private-registry-access-request.js";

export type UpdateContainerServiceRequest = {
  /** The name of the container service to update. */
  serviceName: string;
  /**
   * The power for the container service. The power specifies the amount of memory, vCPUs, and base
   * monthly cost of each node of the container service. The power and scale of a container service
   * makes up its configured capacity. To determine the monthly price of your container service,
   * multiply the base price of the power with the scale (the number of nodes) of the service. Use
   * the GetContainerServicePowers action to view the specifications of each power option.
   */
  power?: PowerUpdateContainerServiceRequest;
  /**
   * The scale for the container service. The scale specifies the allocated compute nodes of the
   * container service. The power and scale of a container service makes up its configured capacity.
   * To determine the monthly price of your container service, multiply the base price of the power
   * with the scale (the number of nodes) of the service.
   */
  scale?: number;
  /** A Boolean value to indicate whether the container service is disabled. */
  isDisabled?: boolean;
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
  privateRegistryAccess?: PrivateRegistryAccessRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContainerServiceRequestSchema: Schema<UpdateContainerServiceRequest> =
  s.object<UpdateContainerServiceRequest>(
    {
      serviceName: s.string(),
      power: s.optional(s.lazy(() => powerUpdateContainerServiceRequestSchema)),
      scale: s.optional(s.int()),
      isDisabled: s.optional(s.boolean()),
      publicDomainNames: s.optional(s.record(s.string(), s.unknown())),
      privateRegistryAccess: s.optional(s.lazy(() => privateRegistryAccessRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
