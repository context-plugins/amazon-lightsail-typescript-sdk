import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailBlueprintsApiSchema,
  type XAmzTargetAmazonLightsailBlueprintsApi,
} from "../models/xamz-target-amazon-lightsail-blueprints-api.js";
import type { Servers } from "../servers.js";

export class Blueprints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Blueprints
   *
   * @remarks
   * Returns the list of available instance images, or blueprints. You can use a blueprint to create
   * a new instance already running a specific operating system, as well as a preinstalled app or
   * development stack. The software each instance is running depends on the blueprint image you
   * choose. Use active blueprints when creating new instances. Inactive blueprints are listed to
   * support customers with existing instances and are not necessarily available to create new
   * instances. Blueprints are marked inactive when they become outdated due to operating system
   * updates or new application releases.
   *
   * @returns Success
   *
   * @throws {@link Blueprints.GetBlueprintsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBlueprints(
    request: Blueprints.GetBlueprintsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Blueprints.GetBlueprintsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBlueprints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailBlueprintsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Blueprints.GetBlueprintsError,
      },
      options,
    );
  }
}

export namespace Blueprints {
  export type GetBlueprintsRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailBlueprintsApi;
  };

  export class GetBlueprintsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBlueprintsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
