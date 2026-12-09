import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailOperationsApiSchema,
  type XAmzTargetAmazonLightsailOperationsApi,
} from "../models/xamz-target-amazon-lightsail-operations-api.js";
import {
  xAmzTargetCloseInstancePublicPortsSchema,
  type XAmzTargetCloseInstancePublicPorts,
} from "../models/xamz-target-close-instance-public-ports.js";
import {
  xAmzTargetCopySnapshotSchema,
  type XAmzTargetCopySnapshot,
} from "../models/xamz-target-copy-snapshot.js";
import {
  xAmzTargetDownloadDefaultKeyPairSchema,
  type XAmzTargetDownloadDefaultKeyPair,
} from "../models/xamz-target-download-default-key-pair.js";
import {
  xAmzTargetGetOperationSchema,
  type XAmzTargetGetOperation,
} from "../models/xamz-target-get-operation.js";
import {
  xAmzTargetGetOperationsForResourceSchema,
  type XAmzTargetGetOperationsForResource,
} from "../models/xamz-target-get-operations-for-resource.js";
import {
  xAmzTargetGetOperationsSchema,
  type XAmzTargetGetOperations,
} from "../models/xamz-target-get-operations.js";
import {
  xAmzTargetIsVpcPeeredSchema,
  type XAmzTargetIsVpcPeered,
} from "../models/xamz-target-is-vpc-peered.js";
import {
  xAmzTargetOpenInstancePublicPortsSchema,
  type XAmzTargetOpenInstancePublicPorts,
} from "../models/xamz-target-open-instance-public-ports.js";
import { xAmzTargetPeerVpcSchema, type XAmzTargetPeerVpc } from "../models/xamz-target-peer-vpc.js";
import {
  xAmzTargetRebootInstanceSchema,
  type XAmzTargetRebootInstance,
} from "../models/xamz-target-reboot-instance.js";
import {
  xAmzTargetRebootRelationalDatabaseSchema,
  type XAmzTargetRebootRelationalDatabase,
} from "../models/xamz-target-reboot-relational-database.js";
import {
  xAmzTargetReleaseStaticIpSchema,
  type XAmzTargetReleaseStaticIp,
} from "../models/xamz-target-release-static-ip.js";
import { xAmzTargetUnpeerVpcSchema, type XAmzTargetUnpeerVpc } from "../models/xamz-target-unpeer-vpc.js";
import type { Servers } from "../servers.js";

export class Operations {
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
   * @throws {@link Operations.AllocateStaticIpError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  allocateStaticIp(
    request: Operations.AllocateStaticIpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AllocateStaticIpError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocateStaticIp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AllocateStaticIpError,
      },
      options,
    );
  }

  /**
   * Close Instance Public Ports
   *
   * @remarks
   * Closes ports for a specific Amazon Lightsail instance. The CloseInstancePublicPorts action
   * supports tag-based access control via resource tags applied to the resource identified by
   * instanceName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CloseInstancePublicPorts2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  closeInstancePublicPorts2(
    request: Operations.CloseInstancePublicPorts2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CloseInstancePublicPorts2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CloseInstancePublicPorts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCloseInstancePublicPortsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CloseInstancePublicPorts2Error,
      },
      options,
    );
  }

  /**
   * Copy Snapshot
   *
   * @remarks
   * Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an
   * automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used
   * to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services
   * Region to another in Amazon Lightsail. When copying a manual snapshot, be sure to define the
   * source region, source snapshot name, and target snapshot name parameters. When copying an
   * automatic snapshot, be sure to define the source region, source resource name, target snapshot
   * name, and either the restore date or the use latest restorable auto snapshot parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopySnapshotError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copySnapshot(
    request: Operations.CopySnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopySnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CopySnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCopySnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopySnapshotError,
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
   * @throws {@link Operations.DownloadDefaultKeyPair2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  downloadDefaultKeyPair2(
    request: Operations.DownloadDefaultKeyPair2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DownloadDefaultKeyPair2Error> {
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
        errorFactory: Operations.DownloadDefaultKeyPair2Error,
      },
      options,
    );
  }

  /**
   * Get Operation
   *
   * @remarks
   * Returns information about a specific operation. Operations include events such as when you
   * create an instance, allocate a static IP, attach a static IP, and so on.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOperationError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOperation(
    request: Operations.GetOperationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetOperationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOperationError,
      },
      options,
    );
  }

  /**
   * Get Operations
   *
   * @remarks
   * Returns information about all operations. Results are returned from oldest to newest, up to a
   * maximum of 200. Results can be paged by making each subsequent call to GetOperations use the
   * maximum (last) statusChangedAt value from the previous request.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOperationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOperations(
    request: Operations.GetOperationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOperations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetOperationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOperationsError,
      },
      options,
    );
  }

  /**
   * Get Operations For Resource
   *
   * @remarks
   * Gets operations for a specific resource (an instance or a static IP).
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOperationsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOperationsForResource(
    request: Operations.GetOperationsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetOperationsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetOperationsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetOperationsForResourceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetOperationsForResourceError,
      },
      options,
    );
  }

  /**
   * Is Vpc Peered
   *
   * @remarks
   * Returns a Boolean value indicating whether your Lightsail VPC is peered.
   *
   * @returns Success
   *
   * @throws {@link Operations.IsVpcPeered2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  isVpcPeered2(
    request: Operations.IsVpcPeered2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.IsVpcPeered2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#IsVpcPeered"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetIsVpcPeeredSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.IsVpcPeered2Error,
      },
      options,
    );
  }

  /**
   * Open Instance Public Ports
   *
   * @remarks
   * Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to
   * connect to the instance through the ports, and the protocol. The OpenInstancePublicPorts action
   * supports tag-based access control via resource tags applied to the resource identified by
   * instanceName. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.OpenInstancePublicPorts2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  openInstancePublicPorts2(
    request: Operations.OpenInstancePublicPorts2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.OpenInstancePublicPorts2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#OpenInstancePublicPorts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetOpenInstancePublicPortsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.OpenInstancePublicPorts2Error,
      },
      options,
    );
  }

  /**
   * Peer Vpc
   *
   * @remarks
   * Peers the Lightsail VPC with the user's default VPC.
   *
   * @returns Success
   *
   * @throws {@link Operations.PeerVpc2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  peerVpc2(
    request: Operations.PeerVpc2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PeerVpc2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PeerVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPeerVpcSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PeerVpc2Error,
      },
      options,
    );
  }

  /**
   * Reboot Instance
   *
   * @remarks
   * Restarts a specific instance. The reboot instance operation supports tag-based access control
   * via resource tags applied to the resource identified by instance name. For more information,
   * see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.RebootInstance2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootInstance2(
    request: Operations.RebootInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RebootInstance2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RebootInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRebootInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RebootInstance2Error,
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
   * @throws {@link Operations.RebootRelationalDatabaseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootRelationalDatabase(
    request: Operations.RebootRelationalDatabaseRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RebootRelationalDatabaseError> {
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
        errorFactory: Operations.RebootRelationalDatabaseError,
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
   * @throws {@link Operations.ReleaseStaticIpError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  releaseStaticIp(
    request: Operations.ReleaseStaticIpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ReleaseStaticIpError> {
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
        errorFactory: Operations.ReleaseStaticIpError,
      },
      options,
    );
  }

  /**
   * Unpeer Vpc
   *
   * @remarks
   * Unpeers the Lightsail VPC from the user's default VPC.
   *
   * @returns Success
   *
   * @throws {@link Operations.UnpeerVpc2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unpeerVpc2(
    request: Operations.UnpeerVpc2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UnpeerVpc2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnpeerVpc"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUnpeerVpcSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UnpeerVpc2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AllocateStaticIpRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailOperationsApi;
  };

  export class AllocateStaticIpError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AllocateStaticIpError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CloseInstancePublicPorts2Request = {
    xAmzTarget: XAmzTargetCloseInstancePublicPorts;
  };

  export class CloseInstancePublicPorts2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CloseInstancePublicPorts2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CopySnapshotRequestParams = {
    xAmzTarget: XAmzTargetCopySnapshot;
  };

  export class CopySnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CopySnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DownloadDefaultKeyPair2Request = {
    xAmzTarget: XAmzTargetDownloadDefaultKeyPair;
  };

  export class DownloadDefaultKeyPair2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DownloadDefaultKeyPair2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetOperationRequestParams = {
    xAmzTarget: XAmzTargetGetOperation;
  };

  export class GetOperationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOperationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetOperationsRequestParams = {
    xAmzTarget: XAmzTargetGetOperations;
  };

  export class GetOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOperationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetOperationsForResourceRequestParams = {
    xAmzTarget: XAmzTargetGetOperationsForResource;
  };

  export class GetOperationsForResourceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOperationsForResourceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type IsVpcPeered2Request = {
    xAmzTarget: XAmzTargetIsVpcPeered;
  };

  export class IsVpcPeered2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<IsVpcPeered2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type OpenInstancePublicPorts2Request = {
    xAmzTarget: XAmzTargetOpenInstancePublicPorts;
  };

  export class OpenInstancePublicPorts2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpenInstancePublicPorts2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type PeerVpc2Request = {
    xAmzTarget: XAmzTargetPeerVpc;
  };

  export class PeerVpc2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PeerVpc2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type RebootInstance2Request = {
    xAmzTarget: XAmzTargetRebootInstance;
  };

  export class RebootInstance2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RebootInstance2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type RebootRelationalDatabaseRequestParams = {
    xAmzTarget: XAmzTargetRebootRelationalDatabase;
  };

  export class RebootRelationalDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RebootRelationalDatabaseError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type ReleaseStaticIpRequestParams = {
    xAmzTarget: XAmzTargetReleaseStaticIp;
  };

  export class ReleaseStaticIpError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReleaseStaticIpError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UnpeerVpc2Request = {
    xAmzTarget: XAmzTargetUnpeerVpc;
  };

  export class UnpeerVpc2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnpeerVpc2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
