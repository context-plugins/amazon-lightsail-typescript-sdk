import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailContainerServicesApiSchema,
  type XAmzTargetAmazonLightsailContainerServicesApi,
} from "../models/xamz-target-amazon-lightsail-container-services-api.js";
import {
  xAmzTargetCreateContainerServiceDeploymentSchema,
  type XAmzTargetCreateContainerServiceDeployment,
} from "../models/xamz-target-create-container-service-deployment.js";
import {
  xAmzTargetCreateContainerServiceRegistryLoginSchema,
  type XAmzTargetCreateContainerServiceRegistryLogin,
} from "../models/xamz-target-create-container-service-registry-login.js";
import {
  xAmzTargetDeleteContainerImageSchema,
  type XAmzTargetDeleteContainerImage,
} from "../models/xamz-target-delete-container-image.js";
import {
  xAmzTargetDeleteContainerServiceSchema,
  type XAmzTargetDeleteContainerService,
} from "../models/xamz-target-delete-container-service.js";
import {
  xAmzTargetGetContainerApiMetadataSchema,
  type XAmzTargetGetContainerApiMetadata,
} from "../models/xamz-target-get-container-api-metadata.js";
import {
  xAmzTargetGetContainerImagesSchema,
  type XAmzTargetGetContainerImages,
} from "../models/xamz-target-get-container-images.js";
import {
  xAmzTargetGetContainerLogSchema,
  type XAmzTargetGetContainerLog,
} from "../models/xamz-target-get-container-log.js";
import {
  xAmzTargetGetContainerServiceDeploymentsSchema,
  type XAmzTargetGetContainerServiceDeployments,
} from "../models/xamz-target-get-container-service-deployments.js";
import {
  xAmzTargetGetContainerServiceMetricDataSchema,
  type XAmzTargetGetContainerServiceMetricData,
} from "../models/xamz-target-get-container-service-metric-data.js";
import {
  xAmzTargetGetContainerServicePowersSchema,
  type XAmzTargetGetContainerServicePowers,
} from "../models/xamz-target-get-container-service-powers.js";
import {
  xAmzTargetGetContainerServicesSchema,
  type XAmzTargetGetContainerServices,
} from "../models/xamz-target-get-container-services.js";
import {
  xAmzTargetRegisterContainerImageSchema,
  type XAmzTargetRegisterContainerImage,
} from "../models/xamz-target-register-container-image.js";
import {
  xAmzTargetUpdateContainerServiceSchema,
  type XAmzTargetUpdateContainerService,
} from "../models/xamz-target-update-container-service.js";
import type { Servers } from "../servers.js";

export class ContainerServices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Container Service
   *
   * @remarks
   * Creates an Amazon Lightsail container service. A Lightsail container service is a compute
   * resource to which you can deploy containers. For more information, see Container services in
   * Amazon Lightsail in the Lightsail Dev Guide.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.CreateContainerServiceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createContainerService(
    request: ContainerServices.CreateContainerServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.CreateContainerServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContainerService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailContainerServicesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.CreateContainerServiceError,
      },
      options,
    );
  }

  /**
   * Create Container Service Deployment
   *
   * @remarks
   * Creates a deployment for your Amazon Lightsail container service. A deployment specifies the
   * containers that will be launched on the container service and their settings, such as the ports
   * to open, the environment variables to apply, and the launch command to run. It also specifies
   * the container that will serve as the public endpoint of the deployment and its settings, such
   * as the HTTP or HTTPS port to use, and the health check configuration. You can deploy containers
   * to your container service using container images from a public registry such as Amazon ECR
   * Public, or from your local machine. For more information, see Creating container images for
   * your Amazon Lightsail container services in the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.CreateContainerServiceDeploymentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createContainerServiceDeployment(
    request: ContainerServices.CreateContainerServiceDeploymentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.CreateContainerServiceDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContainerServiceDeployment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateContainerServiceDeploymentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.CreateContainerServiceDeploymentError,
      },
      options,
    );
  }

  /**
   * Create Container Service Registry Login
   *
   * @remarks
   * Creates a temporary set of log in credentials that you can use to log in to the Docker process
   * on your local machine. After you're logged in, you can use the native Docker commands to push
   * your local container images to the container image registry of your Amazon Lightsail account so
   * that you can use them with your Lightsail container service. The log in credentials expire 12
   * hours after they are created, at which point you will need to create a new set of log in
   * credentials. You can only push container images to the container service registry of your
   * Lightsail account. You cannot pull container images or perform any other container image
   * management actions on the container service registry. After you push your container images to
   * the container image registry of your Lightsail account, use the RegisterContainerImage action
   * to register the pushed images to a specific Lightsail container service. This action is not
   * required if you install and use the Lightsail Control (lightsailctl) plugin to push container
   * images to your Lightsail container service. For more information, see Pushing and managing
   * container images on your Amazon Lightsail container services in the Amazon Lightsail Dev
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.CreateContainerServiceRegistryLoginError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createContainerServiceRegistryLogin(
    request: ContainerServices.CreateContainerServiceRegistryLoginRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.CreateContainerServiceRegistryLoginError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContainerServiceRegistryLogin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateContainerServiceRegistryLoginSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.CreateContainerServiceRegistryLoginError,
      },
      options,
    );
  }

  /**
   * Delete Container Image
   *
   * @remarks
   * Deletes a container image that is registered to your Amazon Lightsail container service.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.DeleteContainerImageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteContainerImage(
    request: ContainerServices.DeleteContainerImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.DeleteContainerImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContainerImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteContainerImageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.DeleteContainerImageError,
      },
      options,
    );
  }

  /**
   * Delete Container Service
   *
   * @remarks
   * Deletes your Amazon Lightsail container service.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.DeleteContainerServiceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteContainerService(
    request: ContainerServices.DeleteContainerServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.DeleteContainerServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContainerService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteContainerServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.DeleteContainerServiceError,
      },
      options,
    );
  }

  /**
   * Get Container APIMetadata
   *
   * @remarks
   * Returns information about Amazon Lightsail containers, such as the current version of the
   * Lightsail Control (lightsailctl) plugin.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerApiMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerApiMetadata(
    request: ContainerServices.GetContainerApiMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerApiMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerAPIMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetContainerApiMetadataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerApiMetadataError,
      },
      options,
    );
  }

  /**
   * Get Container Images
   *
   * @remarks
   * Returns the container images that are registered to your Amazon Lightsail container service. If
   * you created a deployment on your Lightsail container service that uses container images from a
   * public registry like Docker Hub, those images are not returned as part of this action. Those
   * images are not registered to your Lightsail container service.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerImagesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerImages(
    request: ContainerServices.GetContainerImagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerImagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerImages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContainerImagesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerImagesError,
      },
      options,
    );
  }

  /**
   * Get Container Log
   *
   * @remarks
   * Returns the log events of a container of your Amazon Lightsail container service. If your
   * container service has more than one node (i.e., a scale greater than 1), then the log events
   * that are returned for the specified container are merged from all nodes on your container
   * service. Container logs are retained for a certain amount of time. For more information, see
   * Amazon Lightsail endpoints and quotas in the Amazon Web Services General Reference.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerLogError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerLog(
    request: ContainerServices.GetContainerLogRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerLogError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerLog"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContainerLogSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerLogError,
      },
      options,
    );
  }

  /**
   * Get Container Service Deployments
   *
   * @remarks
   * Returns the deployments for your Amazon Lightsail container service A deployment specifies the
   * settings, such as the ports and launch command, of containers that are deployed to your
   * container service. The deployments are ordered by version in ascending order. The newest
   * version is listed at the top of the response. A set number of deployments are kept before the
   * oldest one is replaced with the newest one. For more information, see Amazon Lightsail
   * endpoints and quotas in the Amazon Web Services General Reference.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerServiceDeploymentsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerServiceDeployments(
    request: ContainerServices.GetContainerServiceDeploymentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerServiceDeploymentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerServiceDeployments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetContainerServiceDeploymentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerServiceDeploymentsError,
      },
      options,
    );
  }

  /**
   * Get Container Service Metric Data
   *
   * @remarks
   * Returns the data points of a specific metric of your Amazon Lightsail container service.
   * Metrics report the utilization of your resources. Monitor and collect metric data regularly to
   * maintain the reliability, availability, and performance of your resources.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerServiceMetricDataError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerServiceMetricData(
    request: ContainerServices.GetContainerServiceMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerServiceMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerServiceMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetContainerServiceMetricDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerServiceMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Container Service Powers
   *
   * @remarks
   * Returns the list of powers that can be specified for your Amazon Lightsail container services.
   * The power specifies the amount of memory, the number of vCPUs, and the base price of the
   * container service.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerServicePowersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerServicePowers(
    request: ContainerServices.GetContainerServicePowersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerServicePowersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerServicePowers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetContainerServicePowersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerServicePowersError,
      },
      options,
    );
  }

  /**
   * Get Container Services
   *
   * @remarks
   * Returns information about one or more of your Amazon Lightsail container services.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.GetContainerServicesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContainerServices(
    request: ContainerServices.GetContainerServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.GetContainerServicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContainerServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContainerServicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.GetContainerServicesError,
      },
      options,
    );
  }

  /**
   * Register Container Image
   *
   * @remarks
   * Registers a container image to your Amazon Lightsail container service. This action is not
   * required if you install and use the Lightsail Control (lightsailctl) plugin to push container
   * images to your Lightsail container service. For more information, see Pushing and managing
   * container images on your Amazon Lightsail container services in the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.RegisterContainerImageError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerContainerImage(
    request: ContainerServices.RegisterContainerImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.RegisterContainerImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterContainerImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterContainerImageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.RegisterContainerImageError,
      },
      options,
    );
  }

  /**
   * Update Container Service
   *
   * @remarks
   * Updates the configuration of your Amazon Lightsail container service, such as its power, scale,
   * and public domain names.
   *
   * @returns Success
   *
   * @throws {@link ContainerServices.UpdateContainerServiceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateContainerService(
    request: ContainerServices.UpdateContainerServiceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContainerServices.UpdateContainerServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContainerService"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateContainerServiceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContainerServices.UpdateContainerServiceError,
      },
      options,
    );
  }
}

export namespace ContainerServices {
  export type CreateContainerServiceRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailContainerServicesApi;
  };

  export class CreateContainerServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContainerServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateContainerServiceDeploymentRequestParams = {
    xAmzTarget: XAmzTargetCreateContainerServiceDeployment;
  };

  export class CreateContainerServiceDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContainerServiceDeploymentError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateContainerServiceRegistryLoginRequest = {
    xAmzTarget: XAmzTargetCreateContainerServiceRegistryLogin;
  };

  export class CreateContainerServiceRegistryLoginError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContainerServiceRegistryLoginError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContainerImageRequestParams = {
    xAmzTarget: XAmzTargetDeleteContainerImage;
  };

  export class DeleteContainerImageError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContainerImageError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContainerServiceRequestParams = {
    xAmzTarget: XAmzTargetDeleteContainerService;
  };

  export class DeleteContainerServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContainerServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerApiMetadataRequest = {
    xAmzTarget: XAmzTargetGetContainerApiMetadata;
  };

  export class GetContainerApiMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerApiMetadataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerImagesRequestParams = {
    xAmzTarget: XAmzTargetGetContainerImages;
  };

  export class GetContainerImagesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerImagesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerLogRequestParams = {
    xAmzTarget: XAmzTargetGetContainerLog;
  };

  export class GetContainerLogError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerLogError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerServiceDeploymentsRequestParams = {
    xAmzTarget: XAmzTargetGetContainerServiceDeployments;
  };

  export class GetContainerServiceDeploymentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerServiceDeploymentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerServiceMetricDataRequestParams = {
    xAmzTarget: XAmzTargetGetContainerServiceMetricData;
  };

  export class GetContainerServiceMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerServiceMetricDataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerServicePowersRequest = {
    xAmzTarget: XAmzTargetGetContainerServicePowers;
  };

  export class GetContainerServicePowersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerServicePowersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetContainerServicesRequestParams = {
    xAmzTarget: XAmzTargetGetContainerServices;
  };

  export class GetContainerServicesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContainerServicesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type RegisterContainerImageRequestParams = {
    xAmzTarget: XAmzTargetRegisterContainerImage;
  };

  export class RegisterContainerImageError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterContainerImageError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContainerServiceRequestParams = {
    xAmzTarget: XAmzTargetUpdateContainerService;
  };

  export class UpdateContainerServiceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContainerServiceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
