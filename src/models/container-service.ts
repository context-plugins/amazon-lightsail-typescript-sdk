import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceDeploymentSchema,
  type ContainerServiceDeployment,
} from "./container-service-deployment.js";
import {
  containerServiceStateDetailSchema,
  type ContainerServiceStateDetail,
} from "./container-service-state-detail.js";
import { powerSchema, type Power } from "./power.js";
import { privateRegistryAccessSchema, type PrivateRegistryAccess } from "./private-registry-access.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeAmazonLightsailContainerServicesApiSchema,
  type ResourceTypeAmazonLightsailContainerServicesApi,
} from "./resource-type-amazon-lightsail-container-services-api.js";
import {
  stateAmazonLightsailContainerServicesApiSchema,
  type StateAmazonLightsailContainerServicesApi,
} from "./state-amazon-lightsail-container-services-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type ContainerService = {
  /** The name of the container service. */
  containerServiceName?: string;
  /** The Amazon Resource Name (ARN) of the container service. */
  arn?: string;
  /** The timestamp when the container service was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type of the container service. */
  resourceType?: ResourceTypeAmazonLightsailContainerServicesApi;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /**
   * The power specification of the container service. The power specifies the amount of RAM, the
   * number of vCPUs, and the base price of the container service.
   */
  power?: Power;
  /** The ID of the power of the container service. */
  powerId?: string;
  /**
   * The current state of the container service. The following container service states are
   * possible: PENDING - The container service is being created. READY - The container service is
   * running but it does not have an active container deployment. DEPLOYING - The container service
   * is launching a container deployment. RUNNING - The container service is running and it has an
   * active container deployment. UPDATING - The container service capacity or its custom domains
   * are being updated. DELETING - The container service is being deleted. DISABLED - The container
   * service is disabled, and its active deploym
   */
  state?: StateAmazonLightsailContainerServicesApi;
  stateDetail?: ContainerServiceStateDetail;
  /**
   * The scale specification of the container service. The scale specifies the allocated compute
   * nodes of the container service.
   */
  scale?: number;
  currentDeployment?: ContainerServiceDeployment;
  nextDeployment?: ContainerServiceDeployment;
  /** A Boolean value indicating whether the container service is disabled. */
  isDisabled?: boolean;
  /**
   * The principal ARN of the container service. The principal ARN can be used to create a trust
   * relationship between your standard Amazon Web Services account and your Lightsail container
   * service. This allows you to give your service permission to access resources in your standard
   * Amazon Web Services account.
   */
  principalArn?: string;
  /**
   * The private domain name of the container service. The private domain name is accessible only by
   * other resources within the default virtual private cloud (VPC) of your Lightsail account.
   */
  privateDomainName?: string;
  /**
   * The public domain name of the container service, such as example.com and www.example.com. You
   * can specify up to four public domain names for a container service. The domain names that you
   * specify are used when you create a deployment with a container configured as the public
   * endpoint of your container service. If you don't specify public domain names, then you can use
   * the default domain of the container service. You must create and validate an SSL/TLS
   * certificate before you can use public domain names with your container service. Use the
   * CreateCertificate action to create a certificate for the
   */
  publicDomainNames?: Record<string, unknown>;
  /**
   * The publicly accessible URL of the container service. If no public endpoint is specified in the
   * currentDeployment, this URL returns a 404 response.
   */
  url?: string;
  privateRegistryAccess?: PrivateRegistryAccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceSchema: Schema<ContainerService> = s.object<ContainerService>(
  {
    containerServiceName: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonLightsailContainerServicesApiSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    power: s.optional(s.lazy(() => powerSchema)),
    powerId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonLightsailContainerServicesApiSchema)),
    stateDetail: s.optional(s.lazy(() => containerServiceStateDetailSchema)),
    scale: s.optional(s.int()),
    currentDeployment: s.optional(s.lazy(() => containerServiceDeploymentSchema)),
    nextDeployment: s.optional(s.lazy(() => containerServiceDeploymentSchema)),
    isDisabled: s.optional(s.boolean()),
    principalArn: s.optional(s.string()),
    privateDomainName: s.optional(s.string()),
    publicDomainNames: s.optional(s.record(s.string(), s.unknown())),
    url: s.optional(s.string()),
    privateRegistryAccess: s.optional(s.lazy(() => privateRegistryAccessSchema)),
  },
  { additionalProperties: s.json() },
);
