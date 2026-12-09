import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailKeypairsApiSchema,
  type XAmzTargetAmazonLightsailKeypairsApi,
} from "../models/xamz-target-amazon-lightsail-keypairs-api.js";
import {
  xAmzTargetDeleteKeyPairSchema,
  type XAmzTargetDeleteKeyPair,
} from "../models/xamz-target-delete-key-pair.js";
import {
  xAmzTargetDownloadDefaultKeyPairSchema,
  type XAmzTargetDownloadDefaultKeyPair,
} from "../models/xamz-target-download-default-key-pair.js";
import { xAmzTargetGetKeyPairSchema, type XAmzTargetGetKeyPair } from "../models/xamz-target-get-key-pair.js";
import {
  xAmzTargetGetKeyPairsSchema,
  type XAmzTargetGetKeyPairs,
} from "../models/xamz-target-get-key-pairs.js";
import {
  xAmzTargetImportKeyPairSchema,
  type XAmzTargetImportKeyPair,
} from "../models/xamz-target-import-key-pair.js";
import type { Servers } from "../servers.js";

export class Keypairs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Key Pair
   *
   * @remarks
   * Creates a custom SSH key pair that you can use with an Amazon Lightsail instance. Use the
   * DownloadDefaultKeyPair action to create a Lightsail default key pair in an Amazon Web Services
   * Region where a default key pair does not currently exist. The create key pair operation
   * supports tag-based access control via request tags. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Keypairs.CreateKeyPairError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createKeyPair(
    request: Keypairs.CreateKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keypairs.CreateKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailKeypairsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keypairs.CreateKeyPairError,
      },
      options,
    );
  }

  /**
   * Delete Key Pair
   *
   * @remarks
   * Deletes the specified key pair by removing the public key from Amazon Lightsail. You can delete
   * key pairs that were created using the ImportKeyPair and CreateKeyPair actions, as well as the
   * Lightsail default key pair. A new default key pair will not be created unless you launch an
   * instance without specifying a custom key pair, or you call the DownloadDefaultKeyPair API. The
   * delete key pair operation supports tag-based access control via resource tags applied to the
   * resource identified by key pair name. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Keypairs.DeleteKeyPairError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteKeyPair(
    request: Keypairs.DeleteKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keypairs.DeleteKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteKeyPairSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keypairs.DeleteKeyPairError,
      },
      options,
    );
  }

  /**
   * Download Default Key Pair
   *
   * @remarks
   * Downloads the regional Amazon Lightsail default key pair. This action also creates a Lightsail
   * default key pair if a default key pair does not currently exist in the Amazon Web Services
   * Region.
   *
   * @returns Success
   *
   * @throws {@link Keypairs.DownloadDefaultKeyPairError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  downloadDefaultKeyPair(
    request: Keypairs.DownloadDefaultKeyPairRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keypairs.DownloadDefaultKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DownloadDefaultKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDownloadDefaultKeyPairSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keypairs.DownloadDefaultKeyPairError,
      },
      options,
    );
  }

  /**
   * Get Key Pair
   *
   * @remarks
   * Returns information about a specific key pair.
   *
   * @returns Success
   *
   * @throws {@link Keypairs.GetKeyPairError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getKeyPair(
    request: Keypairs.GetKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keypairs.GetKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetKeyPairSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keypairs.GetKeyPairError,
      },
      options,
    );
  }

  /**
   * Get Key Pairs
   *
   * @remarks
   * Returns information about all key pairs in the user's account.
   *
   * @returns Success
   *
   * @throws {@link Keypairs.GetKeyPairsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getKeyPairs(
    request: Keypairs.GetKeyPairsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keypairs.GetKeyPairsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetKeyPairs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetKeyPairsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keypairs.GetKeyPairsError,
      },
      options,
    );
  }

  /**
   * Import Key Pair
   *
   * @remarks
   * Imports a public SSH key from a specific key pair.
   *
   * @returns Success
   *
   * @throws {@link Keypairs.ImportKeyPairError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importKeyPair(
    request: Keypairs.ImportKeyPairRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Keypairs.ImportKeyPairError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportKeyPair"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportKeyPairSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Keypairs.ImportKeyPairError,
      },
      options,
    );
  }
}

export namespace Keypairs {
  export type CreateKeyPairRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailKeypairsApi;
  };

  export class CreateKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateKeyPairError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteKeyPairRequestParams = {
    xAmzTarget: XAmzTargetDeleteKeyPair;
  };

  export class DeleteKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteKeyPairError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DownloadDefaultKeyPairRequest = {
    xAmzTarget: XAmzTargetDownloadDefaultKeyPair;
  };

  export class DownloadDefaultKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DownloadDefaultKeyPairError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetKeyPairRequestParams = {
    xAmzTarget: XAmzTargetGetKeyPair;
  };

  export class GetKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKeyPairError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetKeyPairsRequestParams = {
    xAmzTarget: XAmzTargetGetKeyPairs;
  };

  export class GetKeyPairsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetKeyPairsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type ImportKeyPairRequestParams = {
    xAmzTarget: XAmzTargetImportKeyPair;
  };

  export class ImportKeyPairError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportKeyPairError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
