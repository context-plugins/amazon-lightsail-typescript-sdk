import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSchema, type Disk } from "./disk.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeInstanceSnapshotSchema,
  type ResourceTypeInstanceSnapshot,
} from "./resource-type-instance-snapshot.js";
import { stateInstanceSnapshotSchema, type StateInstanceSnapshot } from "./state-instance-snapshot.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceSnapshot = {
  /** The name of the snapshot. */
  name?: string;
  /**
   * The Amazon Resource Name (ARN) of the snapshot
   * (arn:aws:lightsail:us-east-2:123456789101:InstanceSnapshot/d23b5706-3322-4d83-81e5-12345EXAMPLE).
   */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The timestamp when the snapshot was created (1479907467.024). */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The type of resource (usually InstanceSnapshot). */
  resourceType?: ResourceTypeInstanceSnapshot;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The state the snapshot is in. */
  state?: StateInstanceSnapshot;
  /**
   * The progress of the snapshot. This is populated only for disk snapshots, and is null for
   * instance snapshots.
   */
  progress?: string;
  /** An array of disk objects containing information about all block storage disks. */
  fromAttachedDisks?: Disk[];
  /** The instance from which the snapshot was created. */
  fromInstanceName?: string;
  /**
   * The Amazon Resource Name (ARN) of the instance from which the snapshot was created
   * (arn:aws:lightsail:us-east-2:123456789101:Instance/64b8404c-ccb1-430b-8daf-12345EXAMPLE).
   */
  fromInstanceArn?: string;
  /**
   * The blueprint ID from which you created the snapshot (amazon_linux_2023). A blueprint is a
   * virtual private server (or instance) image used to create instances quickly.
   */
  fromBlueprintId?: string;
  /** The bundle ID from which you created the snapshot (micro_x_x). */
  fromBundleId?: string;
  /** A Boolean value indicating whether the snapshot was created from an automatic snapshot. */
  isFromAutoSnapshot?: boolean;
  /** The size in GB of the SSD. */
  sizeInGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSnapshotSchema: Schema<InstanceSnapshot> = s.object<InstanceSnapshot>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeInstanceSnapshotSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    state: s.optional(s.lazy(() => stateInstanceSnapshotSchema)),
    progress: s.optional(s.string()),
    fromAttachedDisks: s.optional(s.array(s.lazy(() => diskSchema))),
    fromInstanceName: s.optional(s.string()),
    fromInstanceArn: s.optional(s.string()),
    fromBlueprintId: s.optional(s.string()),
    fromBundleId: s.optional(s.string()),
    isFromAutoSnapshot: s.optional(s.boolean()),
    sizeInGb: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
