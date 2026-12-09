import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateCloudFormationStackSchema,
  type XAmzTargetCreateCloudFormationStack,
} from "../models/xamz-target-create-cloud-formation-stack.js";
import {
  xAmzTargetCreateGuiSessionAccessDetailsSchema,
  type XAmzTargetCreateGuiSessionAccessDetails,
} from "../models/xamz-target-create-gui-session-access-details.js";
import {
  xAmzTargetDeleteKnownHostKeysSchema,
  type XAmzTargetDeleteKnownHostKeys,
} from "../models/xamz-target-delete-known-host-keys.js";
import {
  xAmzTargetDisableAddOnSchema,
  type XAmzTargetDisableAddOn,
} from "../models/xamz-target-disable-add-on.js";
import {
  xAmzTargetEnableAddOnSchema,
  type XAmzTargetEnableAddOn,
} from "../models/xamz-target-enable-add-on.js";
import {
  xAmzTargetGetActiveNamesSchema,
  type XAmzTargetGetActiveNames,
} from "../models/xamz-target-get-active-names.js";
import {
  xAmzTargetGetCloudFormationStackRecordsSchema,
  type XAmzTargetGetCloudFormationStackRecords,
} from "../models/xamz-target-get-cloud-formation-stack-records.js";
import { xAmzTargetGetProfileSchema, type XAmzTargetGetProfile } from "../models/xamz-target-get-profile.js";
import { xAmzTargetPeerVpcSchema, type XAmzTargetPeerVpc } from "../models/xamz-target-peer-vpc.js";
import {
  xAmzTargetSetIpAddressTypeSchema,
  type XAmzTargetSetIpAddressType,
} from "../models/xamz-target-set-ip-address-type.js";
import {
  xAmzTargetStartGuiSessionSchema,
  type XAmzTargetStartGuiSession,
} from "../models/xamz-target-start-gui-session.js";
import {
  xAmzTargetStopGuiSessionSchema,
  type XAmzTargetStopGuiSession,
} from "../models/xamz-target-stop-gui-session.js";
import { xAmzTargetUnpeerVpcSchema, type XAmzTargetUnpeerVpc } from "../models/xamz-target-unpeer-vpc.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Account {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cloud Formation Stack
   *
   * @remarks
   * Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported
   * Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be
   * used to track the AWS CloudFormation stack created. Use the get cloud formation stack records
   * operation to get a list of the CloudFormation stacks created. Wait until after your new Amazon
   * EC2 instance is created before running the create cloud formation stack operation again with
   * the same export snapshot record.
   *
   * @returns Success
   *
   * @throws {@link Account.CreateCloudFormationStackError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCloudFormationStack(
    request: Account.CreateCloudFormationStackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.CreateCloudFormationStackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCloudFormationStack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateCloudFormationStackSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.CreateCloudFormationStackError,
      },
      options,
    );
  }

  /**
   * Create GUISession Access Details
   *
   * @remarks
   * Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI)
   * session. The primary URL initiates a web-based Amazon DCV session to the virtual computer's
   * application. The secondary URL initiates a web-based Amazon DCV session to the virtual
   * computer's operating session. Use StartGUISession to open the session.
   *
   * @returns Success
   *
   * @throws {@link Account.CreateGuiSessionAccessDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGuiSessionAccessDetails(
    request: Account.CreateGuiSessionAccessDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.CreateGuiSessionAccessDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateGUISessionAccessDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateGuiSessionAccessDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.CreateGuiSessionAccessDetailsError,
      },
      options,
    );
  }

  /**
   * Delete Known Host Keys
   *
   * @remarks
   * Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP
   * clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or
   * RDP clients to connect to the instance after a host key mismatch. Perform this operation only
   * if you were expecting the host key or certificate mismatch or if you are familiar with the new
   * host key or certificate on the instance. For more information, see Troubleshooting connection
   * issues when using the Amazon Lightsail browser-based SSH or RDP client.
   *
   * @returns Success
   *
   * @throws {@link Account.DeleteKnownHostKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteKnownHostKeys(
    request: Account.DeleteKnownHostKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.DeleteKnownHostKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteKnownHostKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteKnownHostKeysSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.DeleteKnownHostKeysError,
      },
      options,
    );
  }

  /**
   * Disable Add On
   *
   * @remarks
   * Disables an add-on for an Amazon Lightsail resource. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Account.DisableAddOnError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableAddOn(
    request: Account.DisableAddOnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.DisableAddOnError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableAddOn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableAddOnSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.DisableAddOnError,
      },
      options,
    );
  }

  /**
   * Enable Add On
   *
   * @remarks
   * Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the
   * Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Account.EnableAddOnError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableAddOn(
    request: Account.EnableAddOnRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.EnableAddOnError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableAddOn"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableAddOnSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.EnableAddOnError,
      },
      options,
    );
  }

  /**
   * Get Active Names
   *
   * @remarks
   * Returns the names of all active (not deleted) resources.
   *
   * @returns Success
   *
   * @throws {@link Account.GetActiveNamesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getActiveNames(
    request: Account.GetActiveNamesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.GetActiveNamesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetActiveNames"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetActiveNamesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.GetActiveNamesError,
      },
      options,
    );
  }

  /**
   * Get Cloud Formation Stack Records
   *
   * @remarks
   * Returns the CloudFormation stack record created as a result of the create cloud formation stack
   * operation. An AWS CloudFormation stack is used to create a new Amazon EC2 instance from an
   * exported Lightsail snapshot.
   *
   * @returns Success
   *
   * @throws {@link Account.GetCloudFormationStackRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCloudFormationStackRecords(
    request: Account.GetCloudFormationStackRecordsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.GetCloudFormationStackRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCloudFormationStackRecords"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCloudFormationStackRecordsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.GetCloudFormationStackRecordsError,
      },
      options,
    );
  }

  /**
   * Get Profile
   *
   * @remarks
   * Returns information about the profile of the Amazon Lightsail account that makes the request.
   * The response includes the profile type and, for accounts enrolled in the Lightsail partner
   * program, the partner membership details.
   *
   * @returns Success
   *
   * @throws {@link Account.GetProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProfile(
    request: Account.GetProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.GetProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.GetProfileError,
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
   * @throws {@link Account.IsVpcPeeredError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  isVpcPeered(
    request: Account.IsVpcPeeredRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.IsVpcPeeredError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#IsVpcPeered"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.IsVpcPeeredError,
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
   * @throws {@link Account.PeerVpcError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  peerVpc(
    request: Account.PeerVpcRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.PeerVpcError> {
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
        errorFactory: Account.PeerVpcError,
      },
      options,
    );
  }

  /**
   * Set Ip Address Type
   *
   * @remarks
   * Sets the IP address type for an Amazon Lightsail resource. Use this action to enable dual-stack
   * for a resource, which enables IPv4 and IPv6 for the specified resource. Alternately, you can
   * use this action to disable dual-stack, and enable IPv4 only.
   *
   * @returns Success
   *
   * @throws {@link Account.SetIpAddressTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setIpAddressType(
    request: Account.SetIpAddressTypeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.SetIpAddressTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetIpAddressType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetIpAddressTypeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.SetIpAddressTypeError,
      },
      options,
    );
  }

  /**
   * Start GUISession
   *
   * @remarks
   * Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s
   * operating system and application. The session will be active for 1 hour. Use this action to
   * resume the session after it expires.
   *
   * @returns Success
   *
   * @throws {@link Account.StartGuiSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startGuiSession(
    request: Account.StartGuiSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.StartGuiSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartGUISession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartGuiSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.StartGuiSessionError,
      },
      options,
    );
  }

  /**
   * Stop GUISession
   *
   * @remarks
   * Terminates a web-based Amazon DCV session that’s used to access a virtual computer’s operating
   * system or application. The session will close and any unsaved data will be lost.
   *
   * @returns Success
   *
   * @throws {@link Account.StopGuiSessionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopGuiSession(
    request: Account.StopGuiSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.StopGuiSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopGUISession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopGuiSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Account.StopGuiSessionError,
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
   * @throws {@link Account.UnpeerVpcError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unpeerVpc(
    request: Account.UnpeerVpcRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Account.UnpeerVpcError> {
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
        errorFactory: Account.UnpeerVpcError,
      },
      options,
    );
  }
}

export namespace Account {
  export type CreateCloudFormationStackRequestParams = {
    xAmzTarget: XAmzTargetCreateCloudFormationStack;
  };

  export class CreateCloudFormationStackError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCloudFormationStackError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateGuiSessionAccessDetailsRequestParams = {
    xAmzTarget: XAmzTargetCreateGuiSessionAccessDetails;
  };

  export class CreateGuiSessionAccessDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGuiSessionAccessDetailsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteKnownHostKeysRequestParams = {
    xAmzTarget: XAmzTargetDeleteKnownHostKeys;
  };

  export class DeleteKnownHostKeysError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteKnownHostKeysError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DisableAddOnRequestParams = {
    xAmzTarget: XAmzTargetDisableAddOn;
  };

  export class DisableAddOnError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableAddOnError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type EnableAddOnRequestParams = {
    xAmzTarget: XAmzTargetEnableAddOn;
  };

  export class EnableAddOnError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableAddOnError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetActiveNamesRequestParams = {
    xAmzTarget: XAmzTargetGetActiveNames;
  };

  export class GetActiveNamesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetActiveNamesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetCloudFormationStackRecordsRequestParams = {
    xAmzTarget: XAmzTargetGetCloudFormationStackRecords;
  };

  export class GetCloudFormationStackRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCloudFormationStackRecordsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetProfileRequest = {
    xAmzTarget: XAmzTargetGetProfile;
  };

  export class GetProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type IsVpcPeeredRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class IsVpcPeeredError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<IsVpcPeeredError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type PeerVpcRequest = {
    xAmzTarget: XAmzTargetPeerVpc;
  };

  export class PeerVpcError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PeerVpcError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type SetIpAddressTypeRequestParams = {
    xAmzTarget: XAmzTargetSetIpAddressType;
  };

  export class SetIpAddressTypeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetIpAddressTypeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type StartGuiSessionRequestParams = {
    xAmzTarget: XAmzTargetStartGuiSession;
  };

  export class StartGuiSessionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartGuiSessionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type StopGuiSessionRequestParams = {
    xAmzTarget: XAmzTargetStopGuiSession;
  };

  export class StopGuiSessionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopGuiSessionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UnpeerVpcRequest = {
    xAmzTarget: XAmzTargetUnpeerVpc;
  };

  export class UnpeerVpcError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnpeerVpcError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
