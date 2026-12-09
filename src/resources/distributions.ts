import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailDistributionsApiSchema,
  type XAmzTargetAmazonLightsailDistributionsApi,
} from "../models/xamz-target-amazon-lightsail-distributions-api.js";
import {
  xAmzTargetAttachCertificateToDistributionSchema,
  type XAmzTargetAttachCertificateToDistribution,
} from "../models/xamz-target-attach-certificate-to-distribution.js";
import {
  xAmzTargetDeleteDistributionSchema,
  type XAmzTargetDeleteDistribution,
} from "../models/xamz-target-delete-distribution.js";
import {
  xAmzTargetDetachCertificateFromDistributionSchema,
  type XAmzTargetDetachCertificateFromDistribution,
} from "../models/xamz-target-detach-certificate-from-distribution.js";
import {
  xAmzTargetGetDistributionBundlesSchema,
  type XAmzTargetGetDistributionBundles,
} from "../models/xamz-target-get-distribution-bundles.js";
import {
  xAmzTargetGetDistributionLatestCacheResetSchema,
  type XAmzTargetGetDistributionLatestCacheReset,
} from "../models/xamz-target-get-distribution-latest-cache-reset.js";
import {
  xAmzTargetGetDistributionMetricDataSchema,
  type XAmzTargetGetDistributionMetricData,
} from "../models/xamz-target-get-distribution-metric-data.js";
import {
  xAmzTargetGetDistributionsSchema,
  type XAmzTargetGetDistributions,
} from "../models/xamz-target-get-distributions.js";
import {
  xAmzTargetResetDistributionCacheSchema,
  type XAmzTargetResetDistributionCache,
} from "../models/xamz-target-reset-distribution-cache.js";
import {
  xAmzTargetUpdateDistributionBundleSchema,
  type XAmzTargetUpdateDistributionBundle,
} from "../models/xamz-target-update-distribution-bundle.js";
import {
  xAmzTargetUpdateDistributionSchema,
  type XAmzTargetUpdateDistribution,
} from "../models/xamz-target-update-distribution.js";
import type { Servers } from "../servers.js";

export class Distributions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Certificate To Distribution
   *
   * @remarks
   * Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN)
   * distribution. After the certificate is attached, your distribution accepts HTTPS traffic for
   * all of the domains that are associated with the certificate. Use the CreateCertificate action
   * to create a certificate that you can attach to your distribution. Only certificates created in
   * the us-east-1 Amazon Web Services Region can be attached to Lightsail distributions. Lightsail
   * distributions are global resources that can reference an origin in any Amazon Web Services
   * Region, and distribute its content globally. However, all distributions are located in the
   * us-east-1 Region.
   *
   * @returns Success
   *
   * @throws {@link Distributions.AttachCertificateToDistribution2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachCertificateToDistribution2(
    request: Distributions.AttachCertificateToDistribution2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.AttachCertificateToDistribution2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachCertificateToDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAttachCertificateToDistributionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.AttachCertificateToDistribution2Error,
      },
      options,
    );
  }

  /**
   * Create Distribution
   *
   * @remarks
   * Creates an Amazon Lightsail content delivery network (CDN) distribution. A distribution is a
   * globally distributed network of caching servers that improve the performance of your website or
   * web application hosted on a Lightsail instance. For more information, see Content delivery
   * networks in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link Distributions.CreateDistributionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDistribution(
    request: Distributions.CreateDistributionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.CreateDistributionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailDistributionsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.CreateDistributionError,
      },
      options,
    );
  }

  /**
   * Delete Distribution
   *
   * @remarks
   * Deletes your Amazon Lightsail content delivery network (CDN) distribution.
   *
   * @returns Success
   *
   * @throws {@link Distributions.DeleteDistributionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDistribution(
    request: Distributions.DeleteDistributionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.DeleteDistributionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDistributionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.DeleteDistributionError,
      },
      options,
    );
  }

  /**
   * Detach Certificate From Distribution
   *
   * @remarks
   * Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN)
   * distribution. After the certificate is detached, your distribution stops accepting traffic for
   * all of the domains that are associated with the certificate.
   *
   * @returns Success
   *
   * @throws {@link Distributions.DetachCertificateFromDistribution2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachCertificateFromDistribution2(
    request: Distributions.DetachCertificateFromDistribution2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.DetachCertificateFromDistribution2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachCertificateFromDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachCertificateFromDistributionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.DetachCertificateFromDistribution2Error,
      },
      options,
    );
  }

  /**
   * Get Distribution Bundles
   *
   * @remarks
   * Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN)
   * distributions. A distribution bundle specifies the monthly network transfer quota and monthly
   * cost of your distribution.
   *
   * @returns Success
   *
   * @throws {@link Distributions.GetDistributionBundlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDistributionBundles(
    request: Distributions.GetDistributionBundlesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.GetDistributionBundlesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDistributionBundles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDistributionBundlesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.GetDistributionBundlesError,
      },
      options,
    );
  }

  /**
   * Get Distribution Latest Cache Reset
   *
   * @remarks
   * Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content
   * delivery network (CDN) distribution.
   *
   * @returns Success
   *
   * @throws {@link Distributions.GetDistributionLatestCacheResetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDistributionLatestCacheReset(
    request: Distributions.GetDistributionLatestCacheResetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.GetDistributionLatestCacheResetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDistributionLatestCacheReset"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDistributionLatestCacheResetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.GetDistributionLatestCacheResetError,
      },
      options,
    );
  }

  /**
   * Get Distribution Metric Data
   *
   * @remarks
   * Returns the data points of a specific metric for an Amazon Lightsail content delivery network
   * (CDN) distribution. Metrics report the utilization of your resources, and the error counts
   * generated by them. Monitor and collect metric data regularly to maintain the reliability,
   * availability, and performance of your resources.
   *
   * @returns Success
   *
   * @throws {@link Distributions.GetDistributionMetricDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDistributionMetricData(
    request: Distributions.GetDistributionMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.GetDistributionMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDistributionMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetDistributionMetricDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.GetDistributionMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Distributions
   *
   * @remarks
   * Returns information about one or more of your Amazon Lightsail content delivery network (CDN)
   * distributions.
   *
   * @returns Success
   *
   * @throws {@link Distributions.GetDistributionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDistributions(
    request: Distributions.GetDistributionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.GetDistributionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDistributions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDistributionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.GetDistributionsError,
      },
      options,
    );
  }

  /**
   * Reset Distribution Cache
   *
   * @remarks
   * Deletes currently cached content from your Amazon Lightsail content delivery network (CDN)
   * distribution. After resetting the cache, the next time a content request is made, your
   * distribution pulls, serves, and caches it from the origin.
   *
   * @returns Success
   *
   * @throws {@link Distributions.ResetDistributionCacheError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resetDistributionCache(
    request: Distributions.ResetDistributionCacheRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.ResetDistributionCacheError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ResetDistributionCache"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetResetDistributionCacheSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.ResetDistributionCacheError,
      },
      options,
    );
  }

  /**
   * Update Distribution
   *
   * @remarks
   * Updates an existing Amazon Lightsail content delivery network (CDN) distribution. Use this
   * action to update the configuration of your existing distribution.
   *
   * @returns Success
   *
   * @throws {@link Distributions.UpdateDistributionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDistribution(
    request: Distributions.UpdateDistributionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.UpdateDistributionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDistribution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDistributionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.UpdateDistributionError,
      },
      options,
    );
  }

  /**
   * Update Distribution Bundle
   *
   * @remarks
   * Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution. A
   * distribution bundle specifies the monthly network transfer quota and monthly cost of your
   * distribution. Update your distribution's bundle if your distribution is going over its monthly
   * network transfer quota and is incurring an overage fee. You can update your distribution's
   * bundle only one time within your monthly Amazon Web Services billing cycle. To determine if you
   * can update your distribution's bundle, use the GetDistributions action. The ableToUpdateBundle
   * parameter in the result will indicate whether you can currently update your distribution's
   * bundle.
   *
   * @returns Success
   *
   * @throws {@link Distributions.UpdateDistributionBundleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDistributionBundle(
    request: Distributions.UpdateDistributionBundleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Distributions.UpdateDistributionBundleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDistributionBundle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateDistributionBundleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Distributions.UpdateDistributionBundleError,
      },
      options,
    );
  }
}

export namespace Distributions {
  export type AttachCertificateToDistribution2Request = {
    xAmzTarget: XAmzTargetAttachCertificateToDistribution;
  };

  export class AttachCertificateToDistribution2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachCertificateToDistribution2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateDistributionRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailDistributionsApi;
  };

  export class CreateDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDistributionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDistributionRequestParams = {
    xAmzTarget: XAmzTargetDeleteDistribution;
  };

  export class DeleteDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDistributionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DetachCertificateFromDistribution2Request = {
    xAmzTarget: XAmzTargetDetachCertificateFromDistribution;
  };

  export class DetachCertificateFromDistribution2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachCertificateFromDistribution2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDistributionBundlesRequest = {
    xAmzTarget: XAmzTargetGetDistributionBundles;
  };

  export class GetDistributionBundlesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDistributionBundlesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDistributionLatestCacheResetRequestParams = {
    xAmzTarget: XAmzTargetGetDistributionLatestCacheReset;
  };

  export class GetDistributionLatestCacheResetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDistributionLatestCacheResetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDistributionMetricDataRequestParams = {
    xAmzTarget: XAmzTargetGetDistributionMetricData;
  };

  export class GetDistributionMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDistributionMetricDataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDistributionsRequestParams = {
    xAmzTarget: XAmzTargetGetDistributions;
  };

  export class GetDistributionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDistributionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type ResetDistributionCacheRequestParams = {
    xAmzTarget: XAmzTargetResetDistributionCache;
  };

  export class ResetDistributionCacheError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetDistributionCacheError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDistributionRequestParams = {
    xAmzTarget: XAmzTargetUpdateDistribution;
  };

  export class UpdateDistributionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDistributionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDistributionBundleRequestParams = {
    xAmzTarget: XAmzTargetUpdateDistributionBundle;
  };

  export class UpdateDistributionBundleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDistributionBundleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
