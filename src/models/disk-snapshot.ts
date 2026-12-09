import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeDiskSnapshotSchema,
  type ResourceTypeDiskSnapshot,
} from "./resource-type-disk-snapshot.js";
import { stateDiskSnapshotSchema, type StateDiskSnapshot } from "./state-disk-snapshot.js";
import { tagSchema, type Tag } from "./tag.js";

export type DiskSnapshot = {
  /** The name of the disk snapshot (my-disk-snapshot). */
  name?: string;
  /** The Amazon Resource Name (ARN) of the disk snapshot. */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The date when the disk snapshot was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type (DiskSnapshot). */
  resourceType?: ResourceTypeDiskSnapshot;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The size of the disk in GB. */
  sizeInGb?: number;
  /** The status of the disk snapshot operation. */
  state?: StateDiskSnapshot;
  /** The progress of the snapshot. */
  progress?: string;
  /** The unique name of the source disk from which the disk snapshot was created. */
  fromDiskName?: string;
  /** The Amazon Resource Name (ARN) of the source disk from which the disk snapshot was created. */
  fromDiskArn?: string;
  /**
   * The unique name of the source instance from which the disk (system volume) snapshot was
   * created.
   */
  fromInstanceName?: string;
  /**
   * The Amazon Resource Name (ARN) of the source instance from which the disk (system volume)
   * snapshot was created.
   */
  fromInstanceArn?: string;
  /** A Boolean value indicating whether the snapshot was created from an automatic snapshot. */
  isFromAutoSnapshot?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskSnapshotSchema: Schema<DiskSnapshot> = s.object<DiskSnapshot>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeDiskSnapshotSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    sizeInGb: s.optional(s.int()),
    state: s.optional(s.lazy(() => stateDiskSnapshotSchema)),
    progress: s.optional(s.string()),
    fromDiskName: s.optional(s.string()),
    fromDiskArn: s.optional(s.string()),
    fromInstanceName: s.optional(s.string()),
    fromInstanceArn: s.optional(s.string()),
    isFromAutoSnapshot: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
