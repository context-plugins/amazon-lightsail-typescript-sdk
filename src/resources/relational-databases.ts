import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailRelationalDatabasesApiSchema,
  type XAmzTargetAmazonLightsailRelationalDatabasesApi,
} from "../models/xamz-target-amazon-lightsail-relational-databases-api.js";
import {
  xAmzTargetCreateRelationalDatabaseFromSnapshotSchema,
  type XAmzTargetCreateRelationalDatabaseFromSnapshot,
} from "../models/xamz-target-create-relational-database-from-snapshot.js";
import {
  xAmzTargetCreateRelationalDatabaseSnapshotSchema,
  type XAmzTargetCreateRelationalDatabaseSnapshot,
} from "../models/xamz-target-create-relational-database-snapshot.js";
import {
  xAmzTargetDeleteRelationalDatabaseSnapshotSchema,
  type XAmzTargetDeleteRelationalDatabaseSnapshot,
} from "../models/xamz-target-delete-relational-database-snapshot.js";
import {
  xAmzTargetDeleteRelationalDatabaseSchema,
  type XAmzTargetDeleteRelationalDatabase,
} from "../models/xamz-target-delete-relational-database.js";
import {
  xAmzTargetGetRelationalDatabaseBlueprintsSchema,
  type XAmzTargetGetRelationalDatabaseBlueprints,
} from "../models/xamz-target-get-relational-database-blueprints.js";
import {
  xAmzTargetGetRelationalDatabaseBundlesSchema,
  type XAmzTargetGetRelationalDatabaseBundles,
} from "../models/xamz-target-get-relational-database-bundles.js";
import {
  xAmzTargetGetRelationalDatabaseEventsSchema,
  type XAmzTargetGetRelationalDatabaseEvents,
} from "../models/xamz-target-get-relational-database-events.js";
import {
  xAmzTargetGetRelationalDatabaseLogEventsSchema,
  type XAmzTargetGetRelationalDatabaseLogEvents,
} from "../models/xamz-target-get-relational-database-log-events.js";
import {
  xAmzTargetGetRelationalDatabaseLogStreamsSchema,
  type XAmzTargetGetRelationalDatabaseLogStreams,
} from "../models/xamz-target-get-relational-database-log-streams.js";
import {
  xAmzTargetGetRelationalDatabaseMasterUserPasswordSchema,
  type XAmzTargetGetRelationalDatabaseMasterUserPassword,
} from "../models/xamz-target-get-relational-database-master-user-password.js";
import {
  xAmzTargetGetRelationalDatabaseMetricDataSchema,
  type XAmzTargetGetRelationalDatabaseMetricData,
} from "../models/xamz-target-get-relational-database-metric-data.js";
import {
  xAmzTargetGetRelationalDatabaseParametersSchema,
  type XAmzTargetGetRelationalDatabaseParameters,
} from "../models/xamz-target-get-relational-database-parameters.js";
import {
  xAmzTargetGetRelationalDatabaseSnapshotSchema,
  type XAmzTargetGetRelationalDatabaseSnapshot,
} from "../models/xamz-target-get-relational-database-snapshot.js";
import {
  xAmzTargetGetRelationalDatabaseSnapshotsSchema,
  type XAmzTargetGetRelationalDatabaseSnapshots,
} from "../models/xamz-target-get-relational-database-snapshots.js";
import {
  xAmzTargetGetRelationalDatabaseSchema,
  type XAmzTargetGetRelationalDatabase,
} from "../models/xamz-target-get-relational-database.js";
import {
  xAmzTargetGetRelationalDatabasesSchema,
  type XAmzTargetGetRelationalDatabases,
} from "../models/xamz-target-get-relational-databases.js";
import {
  xAmzTargetRebootRelationalDatabaseSchema,
  type XAmzTargetRebootRelationalDatabase,
} from "../models/xamz-target-reboot-relational-database.js";
import {
  xAmzTargetStartRelationalDatabaseSchema,
  type XAmzTargetStartRelationalDatabase,
} from "../models/xamz-target-start-relational-database.js";
import {
  xAmzTargetStopRelationalDatabaseSchema,
  type XAmzTargetStopRelationalDatabase,
} from "../models/xamz-target-stop-relational-database.js";
import {
  xAmzTargetUpdateRelationalDatabaseParametersSchema,
  type XAmzTargetUpdateRelationalDatabaseParameters,
} from "../models/xamz-target-update-relational-database-parameters.js";
import {
  xAmzTargetUpdateRelationalDatabaseSchema,
  type XAmzTargetUpdateRelationalDatabase,
} from "../models/xamz-target-update-relational-database.js";
import type { Servers } from "../servers.js";

export class RelationalDatabases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Relational Database
   *
   * @remarks
   * Creates a new database in Amazon Lightsail. The create relational database operation supports
   * tag-based access control via request tags. For more information, see the Amazon Lightsail
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.CreateRelationalDatabaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRelationalDatabase(
    request: RelationalDatabases.CreateRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.CreateRelationalDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailRelationalDatabasesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.CreateRelationalDatabaseError,
      },
      options,
    );
  }

  /**
   * Create Relational Database From Snapshot
   *
   * @remarks
   * Creates a new database from an existing database snapshot in Amazon Lightsail. You can create a
   * new database from a snapshot in if something goes wrong with your original database, or to
   * change it to a different plan, such as a high availability or standard plan. The create
   * relational database from snapshot operation supports tag-based access control via request tags
   * and resource tags applied to the resource identified by relationalDatabaseSnapshotName. For
   * more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.CreateRelationalDatabaseFromSnapshotError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRelationalDatabaseFromSnapshot(
    request: RelationalDatabases.CreateRelationalDatabaseFromSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.CreateRelationalDatabaseFromSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRelationalDatabaseFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateRelationalDatabaseFromSnapshotSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.CreateRelationalDatabaseFromSnapshotError,
      },
      options,
    );
  }

  /**
   * Create Relational Database Snapshot
   *
   * @remarks
   * Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to
   * make copies of a database, and to save data before deleting a database. The create relational
   * database snapshot operation supports tag-based access control via request tags. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.CreateRelationalDatabaseSnapshotError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRelationalDatabaseSnapshot(
    request: RelationalDatabases.CreateRelationalDatabaseSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.CreateRelationalDatabaseSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRelationalDatabaseSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateRelationalDatabaseSnapshotSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.CreateRelationalDatabaseSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete Relational Database
   *
   * @remarks
   * Deletes a database in Amazon Lightsail. The delete relational database operation supports
   * tag-based access control via resource tags applied to the resource identified by
   * relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.DeleteRelationalDatabaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRelationalDatabase(
    request: RelationalDatabases.DeleteRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.DeleteRelationalDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRelationalDatabaseSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.DeleteRelationalDatabaseError,
      },
      options,
    );
  }

  /**
   * Delete Relational Database Snapshot
   *
   * @remarks
   * Deletes a database snapshot in Amazon Lightsail. The delete relational database snapshot
   * operation supports tag-based access control via resource tags applied to the resource
   * identified by relationalDatabaseName. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.DeleteRelationalDatabaseSnapshotError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRelationalDatabaseSnapshot(
    request: RelationalDatabases.DeleteRelationalDatabaseSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.DeleteRelationalDatabaseSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRelationalDatabaseSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRelationalDatabaseSnapshotSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.DeleteRelationalDatabaseSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Relational Database
   *
   * @remarks
   * Returns information about a specific database in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabase(
    request: RelationalDatabases.GetRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRelationalDatabaseSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Blueprints
   *
   * @remarks
   * Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the
   * major engine version of a database. You can use a blueprint ID to create a new database that
   * runs a specific database engine.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseBlueprintsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseBlueprints(
    request: RelationalDatabases.GetRelationalDatabaseBlueprintsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseBlueprintsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseBlueprints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseBlueprintsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseBlueprintsError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Bundles
   *
   * @remarks
   * Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the
   * performance specifications for a database. You can use a bundle ID to create a new database
   * with explicit performance specifications.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseBundlesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseBundles(
    request: RelationalDatabases.GetRelationalDatabaseBundlesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseBundlesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseBundles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseBundlesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseBundlesError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Events
   *
   * @remarks
   * Returns a list of events for a specific database in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseEventsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseEvents(
    request: RelationalDatabases.GetRelationalDatabaseEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseEventsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseEventsError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Log Events
   *
   * @remarks
   * Returns a list of log events for a database in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseLogEventsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseLogEvents(
    request: RelationalDatabases.GetRelationalDatabaseLogEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseLogEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseLogEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseLogEventsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseLogEventsError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Log Streams
   *
   * @remarks
   * Returns a list of available log streams for a specific database in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseLogStreamsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseLogStreams(
    request: RelationalDatabases.GetRelationalDatabaseLogStreamsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseLogStreamsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseLogStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseLogStreamsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseLogStreamsError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Master User Password
   *
   * @remarks
   * Returns the current, previous, or pending versions of the master user password for a Lightsail
   * database. The GetRelationalDatabaseMasterUserPassword operation supports tag-based access
   * control via resource tags applied to the resource identified by relationalDatabaseName.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseMasterUserPassword(
    request: RelationalDatabases.GetRelationalDatabaseMasterUserPasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseMasterUserPassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseMasterUserPasswordSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseMasterUserPasswordError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Metric Data
   *
   * @remarks
   * Returns the data points of the specified metric for a database in Amazon Lightsail. Metrics
   * report the utilization of your resources, and the error counts generated by them. Monitor and
   * collect metric data regularly to maintain the reliability, availability, and performance of
   * your resources.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseMetricDataError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseMetricData(
    request: RelationalDatabases.GetRelationalDatabaseMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseMetricDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Parameters
   *
   * @remarks
   * Returns all of the runtime parameters offered by the underlying database software, or engine,
   * for a specific database in Amazon Lightsail. In addition to the parameter names and values,
   * this operation returns other information about each parameter. This information includes
   * whether changes require a reboot, whether the parameter is modifiable, the allowed values, and
   * the data types.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseParametersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseParameters(
    request: RelationalDatabases.GetRelationalDatabaseParametersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseParametersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseParametersError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Snapshot
   *
   * @remarks
   * Returns information about a specific database snapshot in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseSnapshotError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseSnapshot(
    request: RelationalDatabases.GetRelationalDatabaseSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseSnapshotSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Relational Database Snapshots
   *
   * @remarks
   * Returns information about all of your database snapshots in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabaseSnapshotsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabaseSnapshots(
    request: RelationalDatabases.GetRelationalDatabaseSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabaseSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabaseSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRelationalDatabaseSnapshotsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabaseSnapshotsError,
      },
      options,
    );
  }

  /**
   * Get Relational Databases
   *
   * @remarks
   * Returns information about all of your databases in Amazon Lightsail.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.GetRelationalDatabasesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRelationalDatabases(
    request: RelationalDatabases.GetRelationalDatabasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.GetRelationalDatabasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRelationalDatabases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRelationalDatabasesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.GetRelationalDatabasesError,
      },
      options,
    );
  }

  /**
   * Reboot Relational Database
   *
   * @remarks
   * Restarts a specific database in Amazon Lightsail. The reboot relational database operation
   * supports tag-based access control via resource tags applied to the resource identified by
   * relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.RebootRelationalDatabase2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootRelationalDatabase2(
    request: RelationalDatabases.RebootRelationalDatabase2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.RebootRelationalDatabase2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RebootRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRebootRelationalDatabaseSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.RebootRelationalDatabase2Error,
      },
      options,
    );
  }

  /**
   * Start Relational Database
   *
   * @remarks
   * Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use
   * the reboot relational database operation. The start relational database operation supports
   * tag-based access control via resource tags applied to the resource identified by
   * relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.StartRelationalDatabaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startRelationalDatabase(
    request: RelationalDatabases.StartRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.StartRelationalDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartRelationalDatabaseSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.StartRelationalDatabaseError,
      },
      options,
    );
  }

  /**
   * Stop Relational Database
   *
   * @remarks
   * Stops a specific database that is currently running in Amazon Lightsail. If you don't manually
   * start your database instance after it has been stopped for seven consecutive days, Amazon
   * Lightsail automatically starts it for you. This action helps ensure that your database instance
   * doesn't fall behind on any required maintenance updates. The stop relational database operation
   * supports tag-based access control via resource tags applied to the resource identified by
   * relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.StopRelationalDatabaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopRelationalDatabase(
    request: RelationalDatabases.StopRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.StopRelationalDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopRelationalDatabaseSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.StopRelationalDatabaseError,
      },
      options,
    );
  }

  /**
   * Update Relational Database
   *
   * @remarks
   * Allows the update of one or more attributes of a database in Amazon Lightsail. Updates are
   * applied immediately, or in cases where the updates could result in an outage, are applied
   * during the database's predefined maintenance window. The update relational database operation
   * supports tag-based access control via resource tags applied to the resource identified by
   * relationalDatabaseName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.UpdateRelationalDatabaseError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRelationalDatabase(
    request: RelationalDatabases.UpdateRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.UpdateRelationalDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRelationalDatabase"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRelationalDatabaseSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.UpdateRelationalDatabaseError,
      },
      options,
    );
  }

  /**
   * Update Relational Database Parameters
   *
   * @remarks
   * Allows the update of one or more parameters of a database in Amazon Lightsail. Parameter
   * updates don't cause outages; therefore, their application is not subject to the preferred
   * maintenance window. However, there are two ways in which parameter updates are applied: dynamic
   * or pending-reboot. Parameters marked with a dynamic apply type are applied immediately.
   * Parameters marked with a pending-reboot apply type are applied only after the database is
   * rebooted using the reboot relational database operation. The update relational database
   * parameters operation supports tag-based access control via resource tags applied to the
   * resource identified by relationalDatabaseName. For more information, see the Amazon Lightsail
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link RelationalDatabases.UpdateRelationalDatabaseParametersError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRelationalDatabaseParameters(
    request: RelationalDatabases.UpdateRelationalDatabaseParametersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RelationalDatabases.UpdateRelationalDatabaseParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRelationalDatabaseParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRelationalDatabaseParametersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RelationalDatabases.UpdateRelationalDatabaseParametersError,
      },
      options,
    );
  }
}

export namespace RelationalDatabases {
  export type CreateRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailRelationalDatabasesApi;
  };

  export class CreateRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateRelationalDatabaseFromSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateRelationalDatabaseFromSnapshot;
  };

  export class CreateRelationalDatabaseFromSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRelationalDatabaseFromSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateRelationalDatabaseSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateRelationalDatabaseSnapshot;
  };

  export class CreateRelationalDatabaseSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRelationalDatabaseSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetDeleteRelationalDatabase;
  };

  export class DeleteRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRelationalDatabaseSnapshotRequestParams = {
    xAmzTarget: XAmzTargetDeleteRelationalDatabaseSnapshot;
  };

  export class DeleteRelationalDatabaseSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRelationalDatabaseSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabase;
  };

  export class GetRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseBlueprintsRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseBlueprints;
  };

  export class GetRelationalDatabaseBlueprintsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseBlueprintsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseBundlesRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseBundles;
  };

  export class GetRelationalDatabaseBundlesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseBundlesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseEventsRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseEvents;
  };

  export class GetRelationalDatabaseEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseEventsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseLogEventsRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseLogEvents;
  };

  export class GetRelationalDatabaseLogEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseLogEventsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseLogStreamsRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseLogStreams;
  };

  export class GetRelationalDatabaseLogStreamsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseLogStreamsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseMasterUserPasswordRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseMasterUserPassword;
  };

  export class GetRelationalDatabaseMasterUserPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseMasterUserPasswordError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseMetricDataRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseMetricData;
  };

  export class GetRelationalDatabaseMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseMetricDataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseParametersRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseParameters;
  };

  export class GetRelationalDatabaseParametersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseParametersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseSnapshotRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseSnapshot;
  };

  export class GetRelationalDatabaseSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabaseSnapshotsRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabaseSnapshots;
  };

  export class GetRelationalDatabaseSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabaseSnapshotsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetRelationalDatabasesRequestParams = {
    xAmzTarget: XAmzTargetGetRelationalDatabases;
  };

  export class GetRelationalDatabasesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRelationalDatabasesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type RebootRelationalDatabase2Request = {
    xAmzTarget: XAmzTargetRebootRelationalDatabase;
  };

  export class RebootRelationalDatabase2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RebootRelationalDatabase2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type StartRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetStartRelationalDatabase;
  };

  export class StartRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type StopRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetStopRelationalDatabase;
  };

  export class StopRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetUpdateRelationalDatabase;
  };

  export class UpdateRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRelationalDatabaseParametersRequestParams = {
    xAmzTarget: XAmzTargetUpdateRelationalDatabaseParameters;
  };

  export class UpdateRelationalDatabaseParametersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRelationalDatabaseParametersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
