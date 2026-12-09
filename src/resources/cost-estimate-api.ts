import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailCostEstimateApiSchema,
  type XAmzTargetAmazonLightsailCostEstimateApi,
} from "../models/xamz-target-amazon-lightsail-cost-estimate-api.js";
import type { Servers } from "../servers.js";

export class CostEstimateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Cost Estimate
   *
   * @remarks
   * Retrieves information about the cost estimate for a specified resource. A cost estimate will
   * not generate for a resource that has been deleted.
   *
   * @returns Success
   *
   * @throws {@link CostEstimateApi.GetCostEstimateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCostEstimate(
    request: CostEstimateApi.GetCostEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostEstimateApi.GetCostEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailCostEstimateApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostEstimateApi.GetCostEstimateError,
      },
      options,
    );
  }
}

export namespace CostEstimateApi {
  export type GetCostEstimateRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailCostEstimateApi;
  };

  export class GetCostEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCostEstimateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
