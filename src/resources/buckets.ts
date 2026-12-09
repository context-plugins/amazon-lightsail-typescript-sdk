import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailBucketsApiSchema,
  type XAmzTargetAmazonLightsailBucketsApi,
} from "../models/xamz-target-amazon-lightsail-buckets-api.js";
import {
  xAmzTargetCreateBucketAccessKeySchema,
  type XAmzTargetCreateBucketAccessKey,
} from "../models/xamz-target-create-bucket-access-key.js";
import {
  xAmzTargetDeleteBucketAccessKeySchema,
  type XAmzTargetDeleteBucketAccessKey,
} from "../models/xamz-target-delete-bucket-access-key.js";
import {
  xAmzTargetDeleteBucketSchema,
  type XAmzTargetDeleteBucket,
} from "../models/xamz-target-delete-bucket.js";
import {
  xAmzTargetGetBucketAccessKeysSchema,
  type XAmzTargetGetBucketAccessKeys,
} from "../models/xamz-target-get-bucket-access-keys.js";
import {
  xAmzTargetGetBucketBundlesSchema,
  type XAmzTargetGetBucketBundles,
} from "../models/xamz-target-get-bucket-bundles.js";
import {
  xAmzTargetGetBucketMetricDataSchema,
  type XAmzTargetGetBucketMetricData,
} from "../models/xamz-target-get-bucket-metric-data.js";
import { xAmzTargetGetBucketsSchema, type XAmzTargetGetBuckets } from "../models/xamz-target-get-buckets.js";
import {
  xAmzTargetSetResourceAccessForBucketSchema,
  type XAmzTargetSetResourceAccessForBucket,
} from "../models/xamz-target-set-resource-access-for-bucket.js";
import {
  xAmzTargetUpdateBucketBundleSchema,
  type XAmzTargetUpdateBucketBundle,
} from "../models/xamz-target-update-bucket-bundle.js";
import {
  xAmzTargetUpdateBucketSchema,
  type XAmzTargetUpdateBucket,
} from "../models/xamz-target-update-bucket.js";
import type { Servers } from "../servers.js";

export class Buckets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Bucket
   *
   * @remarks
   * Creates an Amazon Lightsail bucket. A bucket is a cloud storage resource available in the
   * Lightsail object storage service. Use buckets to store objects such as data and its descriptive
   * metadata. For more information about buckets, see Buckets in Amazon Lightsail in the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Buckets.CreateBucketError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBucket(
    request: Buckets.CreateBucketRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.CreateBucketError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBucket"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailBucketsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.CreateBucketError,
      },
      options,
    );
  }

  /**
   * Create Bucket Access Key
   *
   * @remarks
   * Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an
   * access key ID and corresponding secret access key. Access keys grant full programmatic access
   * to the specified bucket and its objects. You can have a maximum of two access keys per bucket.
   * Use the GetBucketAccessKeys action to get a list of current access keys for a specific bucket.
   * For more information about access keys, see Creating access keys for a bucket in Amazon
   * Lightsail in the Amazon Lightsail Developer Guide. The secretAccessKey value is returned only
   * in response to the CreateBucketAccessKey action. You can get a secret access key only when you
   * first create an access key; you cannot get the secret access key later. If you lose the secret
   * access key, you must create a new access key.
   *
   * @returns Success
   *
   * @throws {@link Buckets.CreateBucketAccessKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBucketAccessKey(
    request: Buckets.CreateBucketAccessKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.CreateBucketAccessKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBucketAccessKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateBucketAccessKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.CreateBucketAccessKeyError,
      },
      options,
    );
  }

  /**
   * Delete Bucket
   *
   * @remarks
   * Deletes a Amazon Lightsail bucket. When you delete your bucket, the bucket name is released and
   * can be reused for a new bucket in your account or another Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Buckets.DeleteBucketError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBucket(
    request: Buckets.DeleteBucketRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.DeleteBucketError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBucket"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBucketSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.DeleteBucketError,
      },
      options,
    );
  }

  /**
   * Delete Bucket Access Key
   *
   * @remarks
   * Deletes an access key for the specified Amazon Lightsail bucket. We recommend that you delete
   * an access key if the secret access key is compromised. For more information about access keys,
   * see Creating access keys for a bucket in Amazon Lightsail in the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Buckets.DeleteBucketAccessKeyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBucketAccessKey(
    request: Buckets.DeleteBucketAccessKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.DeleteBucketAccessKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBucketAccessKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBucketAccessKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.DeleteBucketAccessKeyError,
      },
      options,
    );
  }

  /**
   * Get Bucket Access Keys
   *
   * @remarks
   * Returns the existing access key IDs for the specified Amazon Lightsail bucket. This action does
   * not return the secret access key value of an access key. You can get a secret access key only
   * when you create it from the response of the CreateBucketAccessKey action. If you lose the
   * secret access key, you must create a new access key.
   *
   * @returns Success
   *
   * @throws {@link Buckets.GetBucketAccessKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBucketAccessKeys(
    request: Buckets.GetBucketAccessKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.GetBucketAccessKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBucketAccessKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBucketAccessKeysSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.GetBucketAccessKeysError,
      },
      options,
    );
  }

  /**
   * Get Bucket Bundles
   *
   * @remarks
   * Returns the bundles that you can apply to a Amazon Lightsail bucket. The bucket bundle
   * specifies the monthly cost, storage quota, and data transfer quota for a bucket. Use the
   * UpdateBucketBundle action to update the bundle for a bucket.
   *
   * @returns Success
   *
   * @throws {@link Buckets.GetBucketBundlesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBucketBundles(
    request: Buckets.GetBucketBundlesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.GetBucketBundlesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBucketBundles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBucketBundlesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.GetBucketBundlesError,
      },
      options,
    );
  }

  /**
   * Get Bucket Metric Data
   *
   * @remarks
   * Returns the data points of a specific metric for an Amazon Lightsail bucket. Metrics report the
   * utilization of a bucket. View and collect metric data regularly to monitor the number of
   * objects stored in a bucket (including object versions) and the storage space used by those
   * objects.
   *
   * @returns Success
   *
   * @throws {@link Buckets.GetBucketMetricDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBucketMetricData(
    request: Buckets.GetBucketMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.GetBucketMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBucketMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBucketMetricDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.GetBucketMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Buckets
   *
   * @remarks
   * Returns information about one or more Amazon Lightsail buckets. The information returned
   * includes the synchronization status of the Amazon Simple Storage Service (Amazon S3)
   * account-level block public access feature for your Lightsail buckets. For more information
   * about buckets, see Buckets in Amazon Lightsail in the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Buckets.GetBucketsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBuckets(
    request: Buckets.GetBucketsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.GetBucketsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBuckets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBucketsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.GetBucketsError,
      },
      options,
    );
  }

  /**
   * Set Resource Access For Bucket
   *
   * @remarks
   * Sets the Amazon Lightsail resources that can access the specified Lightsail bucket. Lightsail
   * buckets currently support setting access for Lightsail instances in the same Amazon Web
   * Services Region.
   *
   * @returns Success
   *
   * @throws {@link Buckets.SetResourceAccessForBucketError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setResourceAccessForBucket(
    request: Buckets.SetResourceAccessForBucketRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.SetResourceAccessForBucketError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetResourceAccessForBucket"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetResourceAccessForBucketSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.SetResourceAccessForBucketError,
      },
      options,
    );
  }

  /**
   * Update Bucket
   *
   * @remarks
   * Updates an existing Amazon Lightsail bucket. Use this action to update the configuration of an
   * existing bucket, such as versioning, public accessibility, and the Amazon Web Services accounts
   * that can access the bucket.
   *
   * @returns Success
   *
   * @throws {@link Buckets.UpdateBucketError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBucket(
    request: Buckets.UpdateBucketRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.UpdateBucketError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateBucket"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBucketSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.UpdateBucketError,
      },
      options,
    );
  }

  /**
   * Update Bucket Bundle
   *
   * @remarks
   * Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket. A bucket bundle
   * specifies the monthly cost, storage space, and data transfer quota for a bucket. You can update
   * a bucket's bundle only one time within a monthly Amazon Web Services billing cycle. To
   * determine if you can update a bucket's bundle, use the GetBuckets action. The
   * ableToUpdateBundle parameter in the response will indicate whether you can currently update a
   * bucket's bundle. Update a bucket's bundle if it's consistently going over its storage space or
   * data transfer quota, or if a bucket's usage is consistently in the lower range of its storage
   * space or data transfer quota. Due to the unpredictable usage fluctuations that a bucket might
   * experience, we strongly recommend that you update a bucket's bundle only as a long-term
   * strategy, instead of as a short-term, monthly cost-cutting measure. Choose a bucket bundle that
   * will provide the bucket with ample storage space and data transfer for a long time to come.
   *
   * @returns Success
   *
   * @throws {@link Buckets.UpdateBucketBundleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateBucketBundle(
    request: Buckets.UpdateBucketBundleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Buckets.UpdateBucketBundleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateBucketBundle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBucketBundleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Buckets.UpdateBucketBundleError,
      },
      options,
    );
  }
}

export namespace Buckets {
  export type CreateBucketRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailBucketsApi;
  };

  export class CreateBucketError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBucketError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateBucketAccessKeyRequestParams = {
    xAmzTarget: XAmzTargetCreateBucketAccessKey;
  };

  export class CreateBucketAccessKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBucketAccessKeyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBucketRequestParams = {
    xAmzTarget: XAmzTargetDeleteBucket;
  };

  export class DeleteBucketError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBucketError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBucketAccessKeyRequestParams = {
    xAmzTarget: XAmzTargetDeleteBucketAccessKey;
  };

  export class DeleteBucketAccessKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBucketAccessKeyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetBucketAccessKeysRequestParams = {
    xAmzTarget: XAmzTargetGetBucketAccessKeys;
  };

  export class GetBucketAccessKeysError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBucketAccessKeysError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetBucketBundlesRequestParams = {
    xAmzTarget: XAmzTargetGetBucketBundles;
  };

  export class GetBucketBundlesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBucketBundlesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetBucketMetricDataRequestParams = {
    xAmzTarget: XAmzTargetGetBucketMetricData;
  };

  export class GetBucketMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBucketMetricDataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetBucketsRequestParams = {
    xAmzTarget: XAmzTargetGetBuckets;
  };

  export class GetBucketsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBucketsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type SetResourceAccessForBucketRequestParams = {
    xAmzTarget: XAmzTargetSetResourceAccessForBucket;
  };

  export class SetResourceAccessForBucketError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetResourceAccessForBucketError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBucketRequestParams = {
    xAmzTarget: XAmzTargetUpdateBucket;
  };

  export class UpdateBucketError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBucketError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBucketBundleRequestParams = {
    xAmzTarget: XAmzTargetUpdateBucketBundle;
  };

  export class UpdateBucketBundleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBucketBundleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
