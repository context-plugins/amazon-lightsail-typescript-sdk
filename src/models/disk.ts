import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnSchema, type AddOn } from "./add-on.js";
import { autoMountStatusSchema, type AutoMountStatus } from "./auto-mount-status.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import { resourceTypeDiskSchema, type ResourceTypeDisk } from "./resource-type-disk.js";
import {
  stateAmazonLightsailBlockstorageApiSchema,
  type StateAmazonLightsailBlockstorageApi,
} from "./state-amazon-lightsail-blockstorage-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type Disk = {
  /** The unique name of the disk. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the disk. */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about an
   * instance or another resource in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The date when the disk was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type (Disk). */
  resourceType?: ResourceTypeDisk;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** An array of objects representing the add-ons enabled on the disk. */
  addOns?: AddOn[];
  /** The size of the disk in GB. */
  sizeInGb?: number;
  /**
   * A Boolean value indicating whether this disk is a system disk (has an operating system loaded
   * on it).
   */
  isSystemDisk?: boolean;
  /** The input/output operations per second (IOPS) of the disk. */
  iops?: number;
  /** The disk path. */
  path?: string;
  /** Describes the status of the disk. */
  state?: StateAmazonLightsailBlockstorageApi;
  /** The resources to which the disk is attached. */
  attachedTo?: string;
  /** A Boolean value indicating whether the disk is attached. */
  isAttached?: boolean;
  /**
   * (Discontinued) The attachment state of the disk. In releases prior to November 14, 2017, this
   * parameter returned attached for system disks in the API response. It is now discontinued, but
   * still included in the response. Use isAttached instead.
   */
  attachmentState?: string;
  /**
   * (Discontinued) The number of GB in use by the disk. In releases prior to November 14, 2017,
   * this parameter was not included in the API response. It is now discontinued.
   */
  gbInUse?: number;
  /**
   * The status of automatically mounting a storage disk to a virtual computer. This parameter only
   * applies to Lightsail for Research resources.
   */
  autoMountStatus?: AutoMountStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskSchema: Schema<Disk> = s.object<Disk>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeDiskSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    addOns: s.optional(s.array(s.lazy(() => addOnSchema))),
    sizeInGb: s.optional(s.int()),
    isSystemDisk: s.optional(s.boolean()),
    iops: s.optional(s.int()),
    path: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateAmazonLightsailBlockstorageApiSchema)),
    attachedTo: s.optional(s.string()),
    isAttached: s.optional(s.boolean()),
    attachmentState: s.optional(s.string()),
    gbInUse: s.optional(s.int()),
    autoMountStatus: s.optional(s.lazy(() => autoMountStatusSchema)),
  },
  { additionalProperties: s.json() },
);
