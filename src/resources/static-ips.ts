import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAllocateStaticIpSchema,
  type XAmzTargetAllocateStaticIp,
} from "../models/xamz-target-allocate-static-ip.js";
import {
  xAmzTargetAmazonLightsailStaticIpsApiSchema,
  type XAmzTargetAmazonLightsailStaticIpsApi,
} from "../models/xamz-target-amazon-lightsail-static-ips-api.js";
import {
  xAmzTargetDetachStaticIpSchema,
  type XAmzTargetDetachStaticIp,
} from "../models/xamz-target-detach-static-ip.js";
import {
  xAmzTargetGetStaticIpSchema,
  type XAmzTargetGetStaticIp,
} from "../models/xamz-target-get-static-ip.js";
import {
  xAmzTargetGetStaticIpsSchema,
  type XAmzTargetGetStaticIps,
} from "../models/xamz-target-get-static-ips.js";
import {
  xAmzTargetReleaseStaticIpSchema,
  type XAmzTargetReleaseStaticIp,
} from "../models/xamz-target-release-static-ip.js";
import type { Servers } from "../servers.js";

export class StaticIps {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Allocate Static Ip
   *
   * @remarks
   * Allocates a static IP address.
   *
   * @returns Success
   *
   * @throws {@link StaticIps.AllocateStaticIp2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  allocateStaticIp2(
    request: StaticIps.AllocateStaticIp2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, StaticIps.AllocateStaticIp2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocateStaticIp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAllocateStaticIpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StaticIps.AllocateStaticIp2Error,
      },
      options,
    );
  }

  /**
   * Attach Static Ip
   *
   * @remarks
   * Attaches a static IP address to a specific Amazon Lightsail instance.
   *
   * @returns Success
   *
   * @throws {@link StaticIps.AttachStaticIpError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachStaticIp(
    request: StaticIps.AttachStaticIpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StaticIps.AttachStaticIpError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachStaticIp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailStaticIpsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StaticIps.AttachStaticIpError,
      },
      options,
    );
  }

  /**
   * Detach Static Ip
   *
   * @remarks
   * Detaches a static IP from the Amazon Lightsail instance to which it is attached.
   *
   * @returns Success
   *
   * @throws {@link StaticIps.DetachStaticIpError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachStaticIp(
    request: StaticIps.DetachStaticIpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StaticIps.DetachStaticIpError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachStaticIp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDetachStaticIpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StaticIps.DetachStaticIpError,
      },
      options,
    );
  }

  /**
   * Get Static Ip
   *
   * @remarks
   * Returns information about an Amazon Lightsail static IP.
   *
   * @returns Success
   *
   * @throws {@link StaticIps.GetStaticIpError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStaticIp(
    request: StaticIps.GetStaticIpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StaticIps.GetStaticIpError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetStaticIp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetStaticIpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StaticIps.GetStaticIpError,
      },
      options,
    );
  }

  /**
   * Get Static Ips
   *
   * @remarks
   * Returns information about all static IPs in the user's account.
   *
   * @returns Success
   *
   * @throws {@link StaticIps.GetStaticIpsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStaticIps(
    request: StaticIps.GetStaticIpsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, StaticIps.GetStaticIpsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetStaticIps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetStaticIpsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StaticIps.GetStaticIpsError,
      },
      options,
    );
  }

  /**
   * Release Static Ip
   *
   * @remarks
   * Deletes a specific static IP from your account.
   *
   * @returns Success
   *
   * @throws {@link StaticIps.ReleaseStaticIp2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  releaseStaticIp2(
    request: StaticIps.ReleaseStaticIp2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, StaticIps.ReleaseStaticIp2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReleaseStaticIp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetReleaseStaticIpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: StaticIps.ReleaseStaticIp2Error,
      },
      options,
    );
  }
}

export namespace StaticIps {
  export type AllocateStaticIp2Request = {
    xAmzTarget: XAmzTargetAllocateStaticIp;
  };

  export class AllocateStaticIp2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AllocateStaticIp2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type AttachStaticIpRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailStaticIpsApi;
  };

  export class AttachStaticIpError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachStaticIpError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DetachStaticIpRequestParams = {
    xAmzTarget: XAmzTargetDetachStaticIp;
  };

  export class DetachStaticIpError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachStaticIpError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetStaticIpRequestParams = {
    xAmzTarget: XAmzTargetGetStaticIp;
  };

  export class GetStaticIpError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStaticIpError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetStaticIpsRequestParams = {
    xAmzTarget: XAmzTargetGetStaticIps;
  };

  export class GetStaticIpsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStaticIpsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type ReleaseStaticIp2Request = {
    xAmzTarget: XAmzTargetReleaseStaticIp;
  };

  export class ReleaseStaticIp2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReleaseStaticIp2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
