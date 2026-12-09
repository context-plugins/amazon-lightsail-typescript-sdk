import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailDomainsApiSchema,
  type XAmzTargetAmazonLightsailDomainsApi,
} from "../models/xamz-target-amazon-lightsail-domains-api.js";
import {
  xAmzTargetCreateDomainEntrySchema,
  type XAmzTargetCreateDomainEntry,
} from "../models/xamz-target-create-domain-entry.js";
import {
  xAmzTargetDeleteDomainEntrySchema,
  type XAmzTargetDeleteDomainEntry,
} from "../models/xamz-target-delete-domain-entry.js";
import {
  xAmzTargetDeleteDomainSchema,
  type XAmzTargetDeleteDomain,
} from "../models/xamz-target-delete-domain.js";
import { xAmzTargetGetDomainSchema, type XAmzTargetGetDomain } from "../models/xamz-target-get-domain.js";
import { xAmzTargetGetDomainsSchema, type XAmzTargetGetDomains } from "../models/xamz-target-get-domains.js";
import {
  xAmzTargetUpdateDomainEntrySchema,
  type XAmzTargetUpdateDomainEntry,
} from "../models/xamz-target-update-domain-entry.js";
import type { Servers } from "../servers.js";

export class Domains {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates a domain resource for the specified domain (example.com). The create domain operation
   * supports tag-based access control via request tags. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Domains.CreateDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDomain(
    request: Domains.CreateDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.CreateDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailDomainsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.CreateDomainError,
      },
      options,
    );
  }

  /**
   * Create Domain Entry
   *
   * @remarks
   * Creates one of the following domain name system (DNS) records in a domain DNS zone: Address
   * (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA),
   * service locator (SRV), or text (TXT). The create domain entry operation supports tag-based
   * access control via resource tags applied to the resource identified by domain name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Domains.CreateDomainEntryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDomainEntry(
    request: Domains.CreateDomainEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.CreateDomainEntryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDomainEntry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDomainEntrySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.CreateDomainEntryError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes the specified domain recordset and all of its domain records. The delete domain
   * operation supports tag-based access control via resource tags applied to the resource
   * identified by domain name. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Domains.DeleteDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDomain(
    request: Domains.DeleteDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.DeleteDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.DeleteDomainError,
      },
      options,
    );
  }

  /**
   * Delete Domain Entry
   *
   * @remarks
   * Deletes a specific domain entry. The delete domain entry operation supports tag-based access
   * control via resource tags applied to the resource identified by domain name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Domains.DeleteDomainEntryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDomainEntry(
    request: Domains.DeleteDomainEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.DeleteDomainEntryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDomainEntry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDomainEntrySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.DeleteDomainEntryError,
      },
      options,
    );
  }

  /**
   * Get Domain
   *
   * @remarks
   * Returns information about a specific domain recordset.
   *
   * @returns Success
   *
   * @throws {@link Domains.GetDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDomain(
    request: Domains.GetDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.GetDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.GetDomainError,
      },
      options,
    );
  }

  /**
   * Get Domains
   *
   * @remarks
   * Returns a list of all domains in the user's account.
   *
   * @returns Success
   *
   * @throws {@link Domains.GetDomainsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDomains(
    request: Domains.GetDomainsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.GetDomainsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDomains"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDomainsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.GetDomainsError,
      },
      options,
    );
  }

  /**
   * Update Domain Entry
   *
   * @remarks
   * Updates a domain recordset after it is created. The update domain entry operation supports
   * tag-based access control via resource tags applied to the resource identified by domain name.
   * For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Domains.UpdateDomainEntryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDomainEntry(
    request: Domains.UpdateDomainEntryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Domains.UpdateDomainEntryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDomainEntry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDomainEntrySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Domains.UpdateDomainEntryError,
      },
      options,
    );
  }
}

export namespace Domains {
  export type CreateDomainRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailDomainsApi;
  };

  export class CreateDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateDomainEntryRequestParams = {
    xAmzTarget: XAmzTargetCreateDomainEntry;
  };

  export class CreateDomainEntryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainEntryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDomainRequestParams = {
    xAmzTarget: XAmzTargetDeleteDomain;
  };

  export class DeleteDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDomainEntryRequestParams = {
    xAmzTarget: XAmzTargetDeleteDomainEntry;
  };

  export class DeleteDomainEntryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainEntryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDomainRequestParams = {
    xAmzTarget: XAmzTargetGetDomain;
  };

  export class GetDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDomainsRequestParams = {
    xAmzTarget: XAmzTargetGetDomains;
  };

  export class GetDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDomainEntryRequestParams = {
    xAmzTarget: XAmzTargetUpdateDomainEntry;
  };

  export class UpdateDomainEntryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainEntryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
