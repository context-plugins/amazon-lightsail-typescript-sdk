import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailLoadBalancersApiSchema,
  type XAmzTargetAmazonLightsailLoadBalancersApi,
} from "../models/xamz-target-amazon-lightsail-load-balancers-api.js";
import {
  xAmzTargetAttachInstancesToLoadBalancerSchema,
  type XAmzTargetAttachInstancesToLoadBalancer,
} from "../models/xamz-target-attach-instances-to-load-balancer.js";
import {
  xAmzTargetDeleteLoadBalancerSchema,
  type XAmzTargetDeleteLoadBalancer,
} from "../models/xamz-target-delete-load-balancer.js";
import {
  xAmzTargetDetachInstancesFromLoadBalancerSchema,
  type XAmzTargetDetachInstancesFromLoadBalancer,
} from "../models/xamz-target-detach-instances-from-load-balancer.js";
import {
  xAmzTargetGetLoadBalancerMetricDataSchema,
  type XAmzTargetGetLoadBalancerMetricData,
} from "../models/xamz-target-get-load-balancer-metric-data.js";
import {
  xAmzTargetGetLoadBalancerTlsPoliciesSchema,
  type XAmzTargetGetLoadBalancerTlsPolicies,
} from "../models/xamz-target-get-load-balancer-tls-policies.js";
import {
  xAmzTargetGetLoadBalancerSchema,
  type XAmzTargetGetLoadBalancer,
} from "../models/xamz-target-get-load-balancer.js";
import {
  xAmzTargetGetLoadBalancersSchema,
  type XAmzTargetGetLoadBalancers,
} from "../models/xamz-target-get-load-balancers.js";
import {
  xAmzTargetUpdateLoadBalancerAttributeSchema,
  type XAmzTargetUpdateLoadBalancerAttribute,
} from "../models/xamz-target-update-load-balancer-attribute.js";
import type { Servers } from "../servers.js";

export class LoadBalancers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Instances To Load Balancer
   *
   * @remarks
   * Attaches one or more Lightsail instances to a load balancer. After some time, the instances are
   * attached to the load balancer and the health check status is available. The attach instances to
   * load balancer operation supports tag-based access control via resource tags applied to the
   * resource identified by load balancer name. For more information, see the Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.AttachInstancesToLoadBalancer2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachInstancesToLoadBalancer2(
    request: LoadBalancers.AttachInstancesToLoadBalancer2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.AttachInstancesToLoadBalancer2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachInstancesToLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAttachInstancesToLoadBalancerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.AttachInstancesToLoadBalancer2Error,
      },
      options,
    );
  }

  /**
   * Create Load Balancer
   *
   * @remarks
   * Creates a Lightsail load balancer. To learn more about deciding whether to load balance your
   * application, see Configure your Lightsail instances for load balancing. You can create up to 10
   * load balancers per AWS Region in your account. When you create a load balancer, you can specify
   * a unique name and port settings. To change additional load balancer settings, use the
   * UpdateLoadBalancerAttribute operation. The create load balancer operation supports tag-based
   * access control via request tags. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.CreateLoadBalancerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLoadBalancer(
    request: LoadBalancers.CreateLoadBalancerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.CreateLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailLoadBalancersApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.CreateLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Delete Load Balancer
   *
   * @remarks
   * Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load
   * balancer is deleted, you will need to create a new load balancer, create a new certificate, and
   * verify domain ownership again. The delete load balancer operation supports tag-based access
   * control via resource tags applied to the resource identified by load balancer name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.DeleteLoadBalancerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLoadBalancer(
    request: LoadBalancers.DeleteLoadBalancerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.DeleteLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLoadBalancerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.DeleteLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Detach Instances From Load Balancer
   *
   * @remarks
   * Detaches the specified instances from a Lightsail load balancer. This operation waits until the
   * instances are no longer needed before they are detached from the load balancer. The detach
   * instances from load balancer operation supports tag-based access control via resource tags
   * applied to the resource identified by load balancer name. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.DetachInstancesFromLoadBalancer2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachInstancesFromLoadBalancer2(
    request: LoadBalancers.DetachInstancesFromLoadBalancer2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.DetachInstancesFromLoadBalancer2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachInstancesFromLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachInstancesFromLoadBalancerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.DetachInstancesFromLoadBalancer2Error,
      },
      options,
    );
  }

  /**
   * Get Load Balancer
   *
   * @remarks
   * Returns information about the specified Lightsail load balancer.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.GetLoadBalancerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoadBalancer(
    request: LoadBalancers.GetLoadBalancerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.GetLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLoadBalancerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.GetLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Get Load Balancer Metric Data
   *
   * @remarks
   * Returns information about health metrics for your Lightsail load balancer. Metrics report the
   * utilization of your resources, and the error counts generated by them. Monitor and collect
   * metric data regularly to maintain the reliability, availability, and performance of your
   * resources.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.GetLoadBalancerMetricDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoadBalancerMetricData(
    request: LoadBalancers.GetLoadBalancerMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.GetLoadBalancerMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLoadBalancerMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLoadBalancerMetricDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.GetLoadBalancerMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Load Balancer Tls Policies
   *
   * @remarks
   * Returns a list of TLS security policies that you can apply to Lightsail load balancers. For
   * more information about load balancer TLS security policies, see Configuring TLS security
   * policies on your Amazon Lightsail load balancers in the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.GetLoadBalancerTlsPoliciesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoadBalancerTlsPolicies(
    request: LoadBalancers.GetLoadBalancerTlsPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.GetLoadBalancerTlsPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLoadBalancerTlsPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLoadBalancerTlsPoliciesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.GetLoadBalancerTlsPoliciesError,
      },
      options,
    );
  }

  /**
   * Get Load Balancers
   *
   * @remarks
   * Returns information about all load balancers in an account.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.GetLoadBalancersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLoadBalancers(
    request: LoadBalancers.GetLoadBalancersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.GetLoadBalancersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLoadBalancers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLoadBalancersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.GetLoadBalancersError,
      },
      options,
    );
  }

  /**
   * Update Load Balancer Attribute
   *
   * @remarks
   * Updates the specified attribute for a load balancer. You can only update one attribute at a
   * time. The update load balancer attribute operation supports tag-based access control via
   * resource tags applied to the resource identified by load balancer name. For more information,
   * see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.UpdateLoadBalancerAttributeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLoadBalancerAttribute(
    request: LoadBalancers.UpdateLoadBalancerAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.UpdateLoadBalancerAttributeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLoadBalancerAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLoadBalancerAttributeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.UpdateLoadBalancerAttributeError,
      },
      options,
    );
  }
}

export namespace LoadBalancers {
  export type AttachInstancesToLoadBalancer2Request = {
    xAmzTarget: XAmzTargetAttachInstancesToLoadBalancer;
  };

  export class AttachInstancesToLoadBalancer2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachInstancesToLoadBalancer2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateLoadBalancerRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailLoadBalancersApi;
  };

  export class CreateLoadBalancerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoadBalancerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLoadBalancerRequestParams = {
    xAmzTarget: XAmzTargetDeleteLoadBalancer;
  };

  export class DeleteLoadBalancerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoadBalancerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DetachInstancesFromLoadBalancer2Request = {
    xAmzTarget: XAmzTargetDetachInstancesFromLoadBalancer;
  };

  export class DetachInstancesFromLoadBalancer2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachInstancesFromLoadBalancer2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetLoadBalancerRequestParams = {
    xAmzTarget: XAmzTargetGetLoadBalancer;
  };

  export class GetLoadBalancerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoadBalancerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetLoadBalancerMetricDataRequestParams = {
    xAmzTarget: XAmzTargetGetLoadBalancerMetricData;
  };

  export class GetLoadBalancerMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoadBalancerMetricDataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetLoadBalancerTlsPoliciesRequestParams = {
    xAmzTarget: XAmzTargetGetLoadBalancerTlsPolicies;
  };

  export class GetLoadBalancerTlsPoliciesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoadBalancerTlsPoliciesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetLoadBalancersRequestParams = {
    xAmzTarget: XAmzTargetGetLoadBalancers;
  };

  export class GetLoadBalancersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLoadBalancersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLoadBalancerAttributeRequestParams = {
    xAmzTarget: XAmzTargetUpdateLoadBalancerAttribute;
  };

  export class UpdateLoadBalancerAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLoadBalancerAttributeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
