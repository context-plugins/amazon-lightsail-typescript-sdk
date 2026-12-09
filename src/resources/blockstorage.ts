import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailBlockstorageApiSchema,
  type XAmzTargetAmazonLightsailBlockstorageApi,
} from "../models/xamz-target-amazon-lightsail-blockstorage-api.js";
import { xAmzTargetCreateDiskSchema, type XAmzTargetCreateDisk } from "../models/xamz-target-create-disk.js";
import { xAmzTargetDeleteDiskSchema, type XAmzTargetDeleteDisk } from "../models/xamz-target-delete-disk.js";
import { xAmzTargetDetachDiskSchema, type XAmzTargetDetachDisk } from "../models/xamz-target-detach-disk.js";
import { xAmzTargetGetDiskSchema, type XAmzTargetGetDisk } from "../models/xamz-target-get-disk.js";
import { xAmzTargetGetDisksSchema, type XAmzTargetGetDisks } from "../models/xamz-target-get-disks.js";
import type { Servers } from "../servers.js";

export class Blockstorage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Disk
   *
   * @remarks
   * Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the
   * instance with the specified disk name. The attach disk operation supports tag-based access
   * control via resource tags applied to the resource identified by disk name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Blockstorage.AttachDiskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachDisk(
    request: Blockstorage.AttachDiskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blockstorage.AttachDiskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachDisk"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailBlockstorageApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blockstorage.AttachDiskError,
      },
      options,
    );
  }

  /**
   * Create Disk
   *
   * @remarks
   * Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same
   * Availability Zone (us-east-2a). The create disk operation supports tag-based access control via
   * request tags. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Blockstorage.CreateDiskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDisk(
    request: Blockstorage.CreateDiskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blockstorage.CreateDiskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDisk"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDiskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blockstorage.CreateDiskError,
      },
      options,
    );
  }

  /**
   * Delete Disk
   *
   * @remarks
   * Deletes the specified block storage disk. The disk must be in the available state (not attached
   * to a Lightsail instance). The disk may remain in the deleting state for several minutes. The
   * delete disk operation supports tag-based access control via resource tags applied to the
   * resource identified by disk name. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Blockstorage.DeleteDiskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDisk(
    request: Blockstorage.DeleteDiskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blockstorage.DeleteDiskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDisk"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDiskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blockstorage.DeleteDiskError,
      },
      options,
    );
  }

  /**
   * Detach Disk
   *
   * @remarks
   * Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file
   * systems on the device within your operating system before stopping the instance and detaching
   * the disk. The detach disk operation supports tag-based access control via resource tags applied
   * to the resource identified by disk name. For more information, see the Amazon Lightsail
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Blockstorage.DetachDiskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachDisk(
    request: Blockstorage.DetachDiskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blockstorage.DetachDiskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachDisk"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetachDiskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blockstorage.DetachDiskError,
      },
      options,
    );
  }

  /**
   * Get Disk
   *
   * @remarks
   * Returns information about a specific block storage disk.
   *
   * @returns Success
   *
   * @throws {@link Blockstorage.GetDiskError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDisk(
    request: Blockstorage.GetDiskRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blockstorage.GetDiskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDisk"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDiskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blockstorage.GetDiskError,
      },
      options,
    );
  }

  /**
   * Get Disks
   *
   * @remarks
   * Returns information about all block storage disks in your AWS account and region.
   *
   * @returns Success
   *
   * @throws {@link Blockstorage.GetDisksError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDisks(
    request: Blockstorage.GetDisksRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blockstorage.GetDisksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDisks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDisksSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blockstorage.GetDisksError,
      },
      options,
    );
  }
}

export namespace Blockstorage {
  export type AttachDiskRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailBlockstorageApi;
  };

  export class AttachDiskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachDiskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateDiskRequestParams = {
    xAmzTarget: XAmzTargetCreateDisk;
  };

  export class CreateDiskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDiskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDiskRequestParams = {
    xAmzTarget: XAmzTargetDeleteDisk;
  };

  export class DeleteDiskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDiskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DetachDiskRequestParams = {
    xAmzTarget: XAmzTargetDetachDisk;
  };

  export class DetachDiskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachDiskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDiskRequestParams = {
    xAmzTarget: XAmzTargetGetDisk;
  };

  export class GetDiskError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDiskError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDisksRequestParams = {
    xAmzTarget: XAmzTargetGetDisks;
  };

  export class GetDisksError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDisksError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
