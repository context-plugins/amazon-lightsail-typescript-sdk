import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailInstancesApiSchema,
  type XAmzTargetAmazonLightsailInstancesApi,
} from "../models/xamz-target-amazon-lightsail-instances-api.js";
import {
  xAmzTargetCloseInstancePublicPortsSchema,
  type XAmzTargetCloseInstancePublicPorts,
} from "../models/xamz-target-close-instance-public-ports.js";
import {
  xAmzTargetCreateInstancesFromSnapshotSchema,
  type XAmzTargetCreateInstancesFromSnapshot,
} from "../models/xamz-target-create-instances-from-snapshot.js";
import {
  xAmzTargetCreateInstancesSchema,
  type XAmzTargetCreateInstances,
} from "../models/xamz-target-create-instances.js";
import {
  xAmzTargetDeleteInstanceSchema,
  type XAmzTargetDeleteInstance,
} from "../models/xamz-target-delete-instance.js";
import {
  xAmzTargetDetachInstancesFromLoadBalancerSchema,
  type XAmzTargetDetachInstancesFromLoadBalancer,
} from "../models/xamz-target-detach-instances-from-load-balancer.js";
import {
  xAmzTargetGetInstanceAccessDetailsSchema,
  type XAmzTargetGetInstanceAccessDetails,
} from "../models/xamz-target-get-instance-access-details.js";
import {
  xAmzTargetGetInstanceMetricDataSchema,
  type XAmzTargetGetInstanceMetricData,
} from "../models/xamz-target-get-instance-metric-data.js";
import {
  xAmzTargetGetInstancePortStatesSchema,
  type XAmzTargetGetInstancePortStates,
} from "../models/xamz-target-get-instance-port-states.js";
import {
  xAmzTargetGetInstanceStateSchema,
  type XAmzTargetGetInstanceState,
} from "../models/xamz-target-get-instance-state.js";
import {
  xAmzTargetGetInstanceSchema,
  type XAmzTargetGetInstance,
} from "../models/xamz-target-get-instance.js";
import {
  xAmzTargetGetInstancesSchema,
  type XAmzTargetGetInstances,
} from "../models/xamz-target-get-instances.js";
import {
  xAmzTargetOpenInstancePublicPortsSchema,
  type XAmzTargetOpenInstancePublicPorts,
} from "../models/xamz-target-open-instance-public-ports.js";
import {
  xAmzTargetPutInstancePublicPortsSchema,
  type XAmzTargetPutInstancePublicPorts,
} from "../models/xamz-target-put-instance-public-ports.js";
import {
  xAmzTargetRebootInstanceSchema,
  type XAmzTargetRebootInstance,
} from "../models/xamz-target-reboot-instance.js";
import {
  xAmzTargetSetupInstanceHttpsSchema,
  type XAmzTargetSetupInstanceHttps,
} from "../models/xamz-target-setup-instance-https.js";
import {
  xAmzTargetStartInstanceSchema,
  type XAmzTargetStartInstance,
} from "../models/xamz-target-start-instance.js";
import {
  xAmzTargetStopInstanceSchema,
  type XAmzTargetStopInstance,
} from "../models/xamz-target-stop-instance.js";
import {
  xAmzTargetUpdateInstanceMetadataOptionsSchema,
  type XAmzTargetUpdateInstanceMetadataOptions,
} from "../models/xamz-target-update-instance-metadata-options.js";
import type { Servers } from "../servers.js";

export class Instances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Instances To Load Balancer
   *
   * @remarks
   * Attaches one or more Lightsail instances to a load balancer. After some time, the instances are
   * attached to the load balancer and the health check status is available. The attach instances to
   * load balancer operation supports tag-based access control via resource tags applied to the
   * resource identified by load balancer name. For more information, see the Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.AttachInstancesToLoadBalancerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachInstancesToLoadBalancer(
    request: Instances.AttachInstancesToLoadBalancerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.AttachInstancesToLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachInstancesToLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailInstancesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.AttachInstancesToLoadBalancerError,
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
   * @throws {@link Instances.CloseInstancePublicPortsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  closeInstancePublicPorts(
    request: Instances.CloseInstancePublicPortsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.CloseInstancePublicPortsError> {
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
        errorFactory: Instances.CloseInstancePublicPortsError,
      },
      options,
    );
  }

  /**
   * Create Instances
   *
   * @remarks
   * Creates one or more Amazon Lightsail instances. The create instances operation supports
   * tag-based access control via request tags. For more information, see the Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.CreateInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstances(
    request: Instances.CreateInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.CreateInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.CreateInstancesError,
      },
      options,
    );
  }

  /**
   * Create Instances From Snapshot
   *
   * @remarks
   * Creates one or more new instances from a manual or automatic snapshot of an instance. The
   * create instances from snapshot operation supports tag-based access control via request tags and
   * resource tags applied to the resource identified by instance snapshot name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.CreateInstancesFromSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstancesFromSnapshot(
    request: Instances.CreateInstancesFromSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.CreateInstancesFromSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstancesFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateInstancesFromSnapshotSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.CreateInstancesFromSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @remarks
   * Deletes an Amazon Lightsail instance. The delete instance operation supports tag-based access
   * control via resource tags applied to the resource identified by instance name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.DeleteInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInstance(
    request: Instances.DeleteInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.DeleteInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.DeleteInstanceError,
      },
      options,
    );
  }

  /**
   * Detach Instances From Load Balancer
   *
   * @remarks
   * Detaches the specified instances from a Lightsail load balancer. This operation waits until the
   * instances are no longer needed before they are detached from the load balancer. The detach
   * instances from load balancer operation supports tag-based access control via resource tags
   * applied to the resource identified by load balancer name. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.DetachInstancesFromLoadBalancerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachInstancesFromLoadBalancer(
    request: Instances.DetachInstancesFromLoadBalancerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.DetachInstancesFromLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachInstancesFromLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachInstancesFromLoadBalancerSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.DetachInstancesFromLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Get Instance
   *
   * @remarks
   * Returns information about a specific Amazon Lightsail instance, which is a virtual private
   * server.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstance(
    request: Instances.GetInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstanceError,
      },
      options,
    );
  }

  /**
   * Get Instance Access Details
   *
   * @remarks
   * Returns temporary SSH keys you can use to connect to a specific virtual private server, or
   * instance. The get instance access details operation supports tag-based access control via
   * resource tags applied to the resource identified by instance name. For more information, see
   * the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstanceAccessDetailsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstanceAccessDetails(
    request: Instances.GetInstanceAccessDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstanceAccessDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceAccessDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetInstanceAccessDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstanceAccessDetailsError,
      },
      options,
    );
  }

  /**
   * Get Instance Metric Data
   *
   * @remarks
   * Returns the data points for the specified Amazon Lightsail instance metric, given an instance
   * name. Metrics report the utilization of your resources, and the error counts generated by them.
   * Monitor and collect metric data regularly to maintain the reliability, availability, and
   * performance of your resources.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstanceMetricDataError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstanceMetricData(
    request: Instances.GetInstanceMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstanceMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceMetricDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstanceMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Instance Port States
   *
   * @remarks
   * Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses
   * allowed to connect to the instance through the ports, and the protocol.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstancePortStatesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstancePortStates(
    request: Instances.GetInstancePortStatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstancePortStatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstancePortStates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstancePortStatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstancePortStatesError,
      },
      options,
    );
  }

  /**
   * Get Instance State
   *
   * @remarks
   * Returns the state of a specific instance. Works on one instance at a time.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstanceStateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstanceState(
    request: Instances.GetInstanceStateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstanceStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceStateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstanceStateError,
      },
      options,
    );
  }

  /**
   * Get Instances
   *
   * @remarks
   * Returns information about all Amazon Lightsail virtual private servers, or instances.
   *
   * @returns Success
   *
   * @throws {@link Instances.GetInstancesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstances(
    request: Instances.GetInstancesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.GetInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstancesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.GetInstancesError,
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
   * @throws {@link Instances.OpenInstancePublicPortsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  openInstancePublicPorts(
    request: Instances.OpenInstancePublicPortsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.OpenInstancePublicPortsError> {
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
        errorFactory: Instances.OpenInstancePublicPortsError,
      },
      options,
    );
  }

  /**
   * Put Instance Public Ports
   *
   * @remarks
   * Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to
   * connect to the instance through the ports, and the protocol. This action also closes all
   * currently open ports that are not included in the request. Include all of the ports and the
   * protocols you want to open in your PutInstancePublicPortsrequest. Or use the
   * OpenInstancePublicPorts action to open ports without closing currently open ports. The
   * PutInstancePublicPorts action supports tag-based access control via resource tags applied to
   * the resource identified by instanceName. For more information, see the Amazon Lightsail
   * Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.PutInstancePublicPortsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putInstancePublicPorts(
    request: Instances.PutInstancePublicPortsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.PutInstancePublicPortsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutInstancePublicPorts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutInstancePublicPortsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.PutInstancePublicPortsError,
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
   * @throws {@link Instances.RebootInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rebootInstance(
    request: Instances.RebootInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.RebootInstanceError> {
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
        errorFactory: Instances.RebootInstanceError,
      },
      options,
    );
  }

  /**
   * Setup Instance Https
   *
   * @remarks
   * Creates an SSL/TLS certificate that secures traffic for your website. After the certificate is
   * created, it is installed on the specified Lightsail instance. If you provide more than one
   * domain name in the request, at least one name must be less than or equal to 63 characters in
   * length.
   *
   * @returns Success
   *
   * @throws {@link Instances.SetupInstanceHttpsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setupInstanceHttps(
    request: Instances.SetupInstanceHttpsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.SetupInstanceHttpsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetupInstanceHttps"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetupInstanceHttpsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.SetupInstanceHttpsError,
      },
      options,
    );
  }

  /**
   * Start Instance
   *
   * @remarks
   * Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use
   * the reboot instance operation. When you start a stopped instance, Lightsail assigns a new
   * public IP address to the instance. To use the same IP address after stopping and starting an
   * instance, create a static IP address and attach it to the instance. For more information, see
   * the Amazon Lightsail Developer Guide. The start instance operation supports tag-based access
   * control via resource tags applied to the resource identified by instance name. For more
   * information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.StartInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startInstance(
    request: Instances.StartInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.StartInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.StartInstanceError,
      },
      options,
    );
  }

  /**
   * Stop Instance
   *
   * @remarks
   * Stops a specific Amazon Lightsail instance that is currently running. When you start a stopped
   * instance, Lightsail assigns a new public IP address to the instance. To use the same IP address
   * after stopping and starting an instance, create a static IP address and attach it to the
   * instance. For more information, see the Amazon Lightsail Developer Guide. The stop instance
   * operation supports tag-based access control via resource tags applied to the resource
   * identified by instance name. For more information, see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.StopInstanceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopInstance(
    request: Instances.StopInstanceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.StopInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopInstanceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.StopInstanceError,
      },
      options,
    );
  }

  /**
   * Update Instance Metadata Options
   *
   * @remarks
   * Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance.
   * When you modify the parameters on a running instance, the GetInstance or GetInstances API
   * operation initially responds with a state of pending. After the parameter modifications are
   * successfully applied, the state changes to applied in subsequent GetInstance or GetInstances
   * API calls. For more information, see Use IMDSv2 with an Amazon Lightsail instance in the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Instances.UpdateInstanceMetadataOptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateInstanceMetadataOptions(
    request: Instances.UpdateInstanceMetadataOptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Instances.UpdateInstanceMetadataOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateInstanceMetadataOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateInstanceMetadataOptionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Instances.UpdateInstanceMetadataOptionsError,
      },
      options,
    );
  }
}

export namespace Instances {
  export type AttachInstancesToLoadBalancerRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailInstancesApi;
  };

  export class AttachInstancesToLoadBalancerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AttachInstancesToLoadBalancerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CloseInstancePublicPortsRequestParams = {
    xAmzTarget: XAmzTargetCloseInstancePublicPorts;
  };

  export class CloseInstancePublicPortsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CloseInstancePublicPortsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateInstancesRequestParams = {
    xAmzTarget: XAmzTargetCreateInstances;
  };

  export class CreateInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstancesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateInstancesFromSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateInstancesFromSnapshot;
  };

  export class CreateInstancesFromSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstancesFromSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceRequestParams = {
    xAmzTarget: XAmzTargetDeleteInstance;
  };

  export class DeleteInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DetachInstancesFromLoadBalancerRequestParams = {
    xAmzTarget: XAmzTargetDetachInstancesFromLoadBalancer;
  };

  export class DetachInstancesFromLoadBalancerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetachInstancesFromLoadBalancerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceRequestParams = {
    xAmzTarget: XAmzTargetGetInstance;
  };

  export class GetInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceAccessDetailsRequestParams = {
    xAmzTarget: XAmzTargetGetInstanceAccessDetails;
  };

  export class GetInstanceAccessDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceAccessDetailsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceMetricDataRequestParams = {
    xAmzTarget: XAmzTargetGetInstanceMetricData;
  };

  export class GetInstanceMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceMetricDataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstancePortStatesRequestParams = {
    xAmzTarget: XAmzTargetGetInstancePortStates;
  };

  export class GetInstancePortStatesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstancePortStatesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceStateRequestParams = {
    xAmzTarget: XAmzTargetGetInstanceState;
  };

  export class GetInstanceStateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceStateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstancesRequestParams = {
    xAmzTarget: XAmzTargetGetInstances;
  };

  export class GetInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstancesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type OpenInstancePublicPortsRequestParams = {
    xAmzTarget: XAmzTargetOpenInstancePublicPorts;
  };

  export class OpenInstancePublicPortsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpenInstancePublicPortsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type PutInstancePublicPortsRequestParams = {
    xAmzTarget: XAmzTargetPutInstancePublicPorts;
  };

  export class PutInstancePublicPortsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutInstancePublicPortsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type RebootInstanceRequestParams = {
    xAmzTarget: XAmzTargetRebootInstance;
  };

  export class RebootInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RebootInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type SetupInstanceHttpsRequestParams = {
    xAmzTarget: XAmzTargetSetupInstanceHttps;
  };

  export class SetupInstanceHttpsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetupInstanceHttpsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type StartInstanceRequestParams = {
    xAmzTarget: XAmzTargetStartInstance;
  };

  export class StartInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type StopInstanceRequestParams = {
    xAmzTarget: XAmzTargetStopInstance;
  };

  export class StopInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopInstanceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type UpdateInstanceMetadataOptionsRequestParams = {
    xAmzTarget: XAmzTargetUpdateInstanceMetadataOptions;
  };

  export class UpdateInstanceMetadataOptionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceMetadataOptionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
