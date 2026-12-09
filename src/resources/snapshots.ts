import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonLightsailSnapshotsApiSchema,
  type XAmzTargetAmazonLightsailSnapshotsApi,
} from "../models/xamz-target-amazon-lightsail-snapshots-api.js";
import {
  xAmzTargetCopySnapshotSchema,
  type XAmzTargetCopySnapshot,
} from "../models/xamz-target-copy-snapshot.js";
import {
  xAmzTargetCreateDiskFromSnapshotSchema,
  type XAmzTargetCreateDiskFromSnapshot,
} from "../models/xamz-target-create-disk-from-snapshot.js";
import {
  xAmzTargetCreateDiskSnapshotSchema,
  type XAmzTargetCreateDiskSnapshot,
} from "../models/xamz-target-create-disk-snapshot.js";
import {
  xAmzTargetCreateInstanceSnapshotSchema,
  type XAmzTargetCreateInstanceSnapshot,
} from "../models/xamz-target-create-instance-snapshot.js";
import {
  xAmzTargetCreateInstancesFromSnapshotSchema,
  type XAmzTargetCreateInstancesFromSnapshot,
} from "../models/xamz-target-create-instances-from-snapshot.js";
import {
  xAmzTargetDeleteAutoSnapshotSchema,
  type XAmzTargetDeleteAutoSnapshot,
} from "../models/xamz-target-delete-auto-snapshot.js";
import {
  xAmzTargetDeleteDiskSnapshotSchema,
  type XAmzTargetDeleteDiskSnapshot,
} from "../models/xamz-target-delete-disk-snapshot.js";
import {
  xAmzTargetDeleteInstanceSnapshotSchema,
  type XAmzTargetDeleteInstanceSnapshot,
} from "../models/xamz-target-delete-instance-snapshot.js";
import {
  xAmzTargetGetAutoSnapshotsSchema,
  type XAmzTargetGetAutoSnapshots,
} from "../models/xamz-target-get-auto-snapshots.js";
import {
  xAmzTargetGetDiskSnapshotSchema,
  type XAmzTargetGetDiskSnapshot,
} from "../models/xamz-target-get-disk-snapshot.js";
import {
  xAmzTargetGetDiskSnapshotsSchema,
  type XAmzTargetGetDiskSnapshots,
} from "../models/xamz-target-get-disk-snapshots.js";
import {
  xAmzTargetGetExportSnapshotRecordsSchema,
  type XAmzTargetGetExportSnapshotRecords,
} from "../models/xamz-target-get-export-snapshot-records.js";
import {
  xAmzTargetGetInstanceSnapshotSchema,
  type XAmzTargetGetInstanceSnapshot,
} from "../models/xamz-target-get-instance-snapshot.js";
import {
  xAmzTargetGetInstanceSnapshotsSchema,
  type XAmzTargetGetInstanceSnapshots,
} from "../models/xamz-target-get-instance-snapshots.js";
import type { Servers } from "../servers.js";

export class Snapshots {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Snapshots.CopySnapshot2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copySnapshot2(
    request: Snapshots.CopySnapshot2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.CopySnapshot2Error> {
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
        errorFactory: Snapshots.CopySnapshot2Error,
      },
      options,
    );
  }

  /**
   * Create Disk From Snapshot
   *
   * @remarks
   * Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk
   * can be attached to an Amazon Lightsail instance in the same Availability Zone (us-east-2a). The
   * create disk from snapshot operation supports tag-based access control via request tags and
   * resource tags applied to the resource identified by disk snapshot name. For more information,
   * see the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.CreateDiskFromSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDiskFromSnapshot(
    request: Snapshots.CreateDiskFromSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.CreateDiskFromSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDiskFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDiskFromSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.CreateDiskFromSnapshotError,
      },
      options,
    );
  }

  /**
   * Create Disk Snapshot
   *
   * @remarks
   * Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies
   * of disks, and to save data before shutting down a Lightsail instance. You can take a snapshot
   * of an attached disk that is in use; however, snapshots only capture data that has been written
   * to your disk at the time the snapshot command is issued. This may exclude any data that has
   * been cached by any applications or the operating system. If you can pause any file systems on
   * the disk long enough to take a snapshot, your snapshot should be complete. Nevertheless, if you
   * cannot pause all file writes to the disk, you should unmount the disk from within the Lightsail
   * instance, issue the create disk snapshot command, and then remount the disk to ensure a
   * consistent and complete snapshot. You may remount and use your disk while the snapshot status
   * is pending. You can also use this operation to create a snapshot of an instance's system
   * volume. You might want to do this, for example, to recover data from the system volume of a
   * botched instance or to create a backup of the system volume like you would for a block storage
   * disk. To create a snapshot of a system volume, just define the instance name para
   *
   * @returns Success
   *
   * @throws {@link Snapshots.CreateDiskSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDiskSnapshot(
    request: Snapshots.CreateDiskSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.CreateDiskSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDiskSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDiskSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.CreateDiskSnapshotError,
      },
      options,
    );
  }

  /**
   * Create Instance Snapshot
   *
   * @remarks
   * Creates a snapshot of a specific virtual private server, or instance. You can use a snapshot to
   * create a new instance that is based on that snapshot. The create instance snapshot operation
   * supports tag-based access control via request tags. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.CreateInstanceSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstanceSnapshot(
    request: Snapshots.CreateInstanceSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.CreateInstanceSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstanceSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateInstanceSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.CreateInstanceSnapshotError,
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
   * @throws {@link Snapshots.CreateInstancesFromSnapshot2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInstancesFromSnapshot2(
    request: Snapshots.CreateInstancesFromSnapshot2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.CreateInstancesFromSnapshot2Error> {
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
        errorFactory: Snapshots.CreateInstancesFromSnapshot2Error,
      },
      options,
    );
  }

  /**
   * Delete Auto Snapshot
   *
   * @remarks
   * Deletes an automatic snapshot of an instance or disk. For more information, see the Amazon
   * Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.DeleteAutoSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAutoSnapshot(
    request: Snapshots.DeleteAutoSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.DeleteAutoSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAutoSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAutoSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.DeleteAutoSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete Disk Snapshot
   *
   * @remarks
   * Deletes the specified disk snapshot. When you make periodic snapshots of a disk, the snapshots
   * are incremental, and only the blocks on the device that have changed since your last snapshot
   * are saved in the new snapshot. When you delete a snapshot, only the data not needed for any
   * other snapshot is removed. So regardless of which prior snapshots have been deleted, all active
   * snapshots will have access to all the information needed to restore the disk. The delete disk
   * snapshot operation supports tag-based access control via resource tags applied to the resource
   * identified by disk snapshot name. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.DeleteDiskSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDiskSnapshot(
    request: Snapshots.DeleteDiskSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.DeleteDiskSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDiskSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDiskSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.DeleteDiskSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete Instance Snapshot
   *
   * @remarks
   * Deletes a specific snapshot of a virtual private server (or instance). The delete instance
   * snapshot operation supports tag-based access control via resource tags applied to the resource
   * identified by instance snapshot name. For more information, see the Amazon Lightsail Developer
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.DeleteInstanceSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInstanceSnapshot(
    request: Snapshots.DeleteInstanceSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.DeleteInstanceSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInstanceSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInstanceSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.DeleteInstanceSnapshotError,
      },
      options,
    );
  }

  /**
   * Export Snapshot
   *
   * @remarks
   * Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute
   * Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with
   * the create cloud formation stack operation to create new Amazon EC2 instances. Exported
   * instance snapshots appear in Amazon EC2 as Amazon Machine Images (AMIs), and the instance
   * system disk appears as an Amazon Elastic Block Store (Amazon EBS) volume. Exported disk
   * snapshots appear in Amazon EC2 as Amazon EBS volumes. Snapshots are exported to the same Amazon
   * Web Services Region in Amazon EC2 as the source Lightsail snapshot. The export snapshot
   * operation supports tag-based access control via resource tags applied to the resource
   * identified by source snapshot name. For more information, see the Amazon Lightsail Developer
   * Guide. Use the get instance snapshots or get disk snapshots operations to get a list of
   * snapshots that you can export to Amazon EC2.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.ExportSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  exportSnapshot(
    request: Snapshots.ExportSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.ExportSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExportSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonLightsailSnapshotsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.ExportSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Auto Snapshots
   *
   * @remarks
   * Returns the available automatic snapshots for an instance or disk. For more information, see
   * the Amazon Lightsail Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.GetAutoSnapshotsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAutoSnapshots(
    request: Snapshots.GetAutoSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.GetAutoSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAutoSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAutoSnapshotsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.GetAutoSnapshotsError,
      },
      options,
    );
  }

  /**
   * Get Disk Snapshot
   *
   * @remarks
   * Returns information about a specific block storage disk snapshot.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.GetDiskSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDiskSnapshot(
    request: Snapshots.GetDiskSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.GetDiskSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDiskSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDiskSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.GetDiskSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Disk Snapshots
   *
   * @remarks
   * Returns information about all block storage disk snapshots in your AWS account and region.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.GetDiskSnapshotsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDiskSnapshots(
    request: Snapshots.GetDiskSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.GetDiskSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDiskSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDiskSnapshotsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.GetDiskSnapshotsError,
      },
      options,
    );
  }

  /**
   * Get Export Snapshot Records
   *
   * @remarks
   * Returns all export snapshot records created as a result of the export snapshot operation. An
   * export snapshot record can be used to create a new Amazon EC2 instance and its related
   * resources with the CreateCloudFormationStack action.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.GetExportSnapshotRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getExportSnapshotRecords(
    request: Snapshots.GetExportSnapshotRecordsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.GetExportSnapshotRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetExportSnapshotRecords"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetExportSnapshotRecordsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.GetExportSnapshotRecordsError,
      },
      options,
    );
  }

  /**
   * Get Instance Snapshot
   *
   * @remarks
   * Returns information about a specific instance snapshot.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.GetInstanceSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstanceSnapshot(
    request: Snapshots.GetInstanceSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.GetInstanceSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.GetInstanceSnapshotError,
      },
      options,
    );
  }

  /**
   * Get Instance Snapshots
   *
   * @remarks
   * Returns all instance snapshots for the user's account.
   *
   * @returns Success
   *
   * @throws {@link Snapshots.GetInstanceSnapshotsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonLightsailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInstanceSnapshots(
    request: Snapshots.GetInstanceSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Snapshots.GetInstanceSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInstanceSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInstanceSnapshotsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Snapshots.GetInstanceSnapshotsError,
      },
      options,
    );
  }
}

export namespace Snapshots {
  export type CopySnapshot2Request = {
    xAmzTarget: XAmzTargetCopySnapshot;
  };

  export class CopySnapshot2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CopySnapshot2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateDiskFromSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateDiskFromSnapshot;
  };

  export class CreateDiskFromSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDiskFromSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateDiskSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateDiskSnapshot;
  };

  export class CreateDiskSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDiskSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateInstanceSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateInstanceSnapshot;
  };

  export class CreateInstanceSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type CreateInstancesFromSnapshot2Request = {
    xAmzTarget: XAmzTargetCreateInstancesFromSnapshot;
  };

  export class CreateInstancesFromSnapshot2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstancesFromSnapshot2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAutoSnapshotRequestParams = {
    xAmzTarget: XAmzTargetDeleteAutoSnapshot;
  };

  export class DeleteAutoSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAutoSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDiskSnapshotRequestParams = {
    xAmzTarget: XAmzTargetDeleteDiskSnapshot;
  };

  export class DeleteDiskSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDiskSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceSnapshotRequestParams = {
    xAmzTarget: XAmzTargetDeleteInstanceSnapshot;
  };

  export class DeleteInstanceSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type ExportSnapshotRequestParams = {
    xAmzTarget: XAmzTargetAmazonLightsailSnapshotsApi;
  };

  export class ExportSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExportSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetAutoSnapshotsRequestParams = {
    xAmzTarget: XAmzTargetGetAutoSnapshots;
  };

  export class GetAutoSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error428", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutoSnapshotsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDiskSnapshotRequestParams = {
    xAmzTarget: XAmzTargetGetDiskSnapshot;
  };

  export class GetDiskSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDiskSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetDiskSnapshotsRequestParams = {
    xAmzTarget: XAmzTargetGetDiskSnapshots;
  };

  export class GetDiskSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDiskSnapshotsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetExportSnapshotRecordsRequestParams = {
    xAmzTarget: XAmzTargetGetExportSnapshotRecords;
  };

  export class GetExportSnapshotRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExportSnapshotRecordsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceSnapshotRequestParams = {
    xAmzTarget: XAmzTargetGetInstanceSnapshot;
  };

  export class GetInstanceSnapshotError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceSnapshotError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type GetInstanceSnapshotsRequestParams = {
    xAmzTarget: XAmzTargetGetInstanceSnapshots;
  };

  export class GetInstanceSnapshotsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error428", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceSnapshotsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 428, kind: "error428", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }
}
