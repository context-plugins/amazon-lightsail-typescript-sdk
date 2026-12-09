import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailAlarmsApiSchema,
  type XAmzTargetAmazonLightsailAlarmsApi,
} from "../models/xamz-target-amazon-lightsail-alarms-api.js";
import { xAmzTargetGetAlarmsSchema, type XAmzTargetGetAlarms } from "../models/xamz-target-get-alarms.js";
import { xAmzTargetPutAlarmSchema, type XAmzTargetPutAlarm } from "../models/xamz-target-put-alarm.js";
import { xAmzTargetTestAlarmSchema, type XAmzTargetTestAlarm } from "../models/xamz-target-test-alarm.js";
import type { Servers } from "../servers.js";

export class Alarms {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Alarm
   *
   * @remarks
   * Deletes an alarm. An alarm is used to monitor a single metric for one of your resources. When a
   * metric condition is met, the alarm can notify you by email, SMS text message, and a banner
   * displayed on the Amazon Lightsail console. For more information, see Alarms in Amazon
   * Lightsail.
   *
   * @returns Success
   *
   * @throws {@link Alarms.DeleteAlarmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAlarm(
    request: Alarms.DeleteAlarmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.DeleteAlarmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailAlarmsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.DeleteAlarmError,
      },
      options,
    );
  }

  /**
   * Get Alarms
   *
   * @remarks
   * Returns information about the configured alarms. Specify an alarm name in your request to
   * return information about a specific alarm, or specify a monitored resource name to return
   * information about all alarms for a specific resource. An alarm is used to monitor a single
   * metric for one of your resources. When a metric condition is met, the alarm can notify you by
   * email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more
   * information, see Alarms in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link Alarms.GetAlarmsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAlarms(
    request: Alarms.GetAlarmsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.GetAlarmsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAlarms"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAlarmsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.GetAlarmsError,
      },
      options,
    );
  }

  /**
   * Put Alarm
   *
   * @remarks
   * Creates or updates an alarm, and associates it with the specified metric. An alarm is used to
   * monitor a single metric for one of your resources. When a metric condition is met, the alarm
   * can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail
   * console. For more information, see Alarms in Amazon Lightsail. When this action creates an
   * alarm, the alarm state is immediately set to INSUFFICIENT_DATA. The alarm is then evaluated and
   * its state is set appropriately. Any actions associated with the new state are then executed.
   * When you update an existing alarm, its state is left unchanged, but the update completely
   * overwrites the previous configuration of the alarm. The alarm is then evaluated with the
   * updated configuration. The put alarm operation supports tag-based access control via request
   * tags. For more information, see the Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Alarms.PutAlarmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAlarm(
    request: Alarms.PutAlarmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.PutAlarmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAlarmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.PutAlarmError,
      },
      options,
    );
  }

  /**
   * Test Alarm
   *
   * @remarks
   * Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification
   * trigger is configured for the specified alarm, the test also sends a notification to the
   * notification protocol (Email and/or SMS) configured for the alarm. An alarm is used to monitor
   * a single metric for one of your resources. When a metric condition is met, the alarm can notify
   * you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For
   * more information, see Alarms in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link Alarms.TestAlarmError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testAlarm(
    request: Alarms.TestAlarmRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Alarms.TestAlarmError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestAlarm"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestAlarmSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Alarms.TestAlarmError,
      },
      options,
    );
  }
}

export namespace Alarms {
  export type DeleteAlarmRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailAlarmsApi;
  };

  export class DeleteAlarmError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAlarmError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetAlarmsRequestParams = {
    xAmzTarget: XAmzTargetGetAlarms;
  };

  export class GetAlarmsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAlarmsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type PutAlarmRequestParams = {
    xAmzTarget: XAmzTargetPutAlarm;
  };

  export class PutAlarmError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAlarmError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type TestAlarmRequestParams = {
    xAmzTarget: XAmzTargetTestAlarm;
  };

  export class TestAlarmError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TestAlarmError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
