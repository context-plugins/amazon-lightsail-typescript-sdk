import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnRequestSchema, type AddOnRequest } from "./add-on-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDiskRequest = {
  /** The unique Lightsail disk name (my-disk). */
  diskName: string;
  /**
   * The Availability Zone where you want to create the disk (us-east-2a). Use the same Availability
   * Zone as the Lightsail instance to which you want to attach the disk. Use the get regions
   * operation to list the Availability Zones where Lightsail is currently available.
   */
  availabilityZone: string;
  /** The size of the disk in GB (32). */
  sizeInGb: number;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** An array of objects that represent the add-ons to enable for the new disk. */
  addOns?: AddOnRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDiskRequestSchema: Schema<CreateDiskRequest> = s.object<CreateDiskRequest>(
  {
    diskName: s.string(),
    availabilityZone: s.string(),
    sizeInGb: s.int(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    addOns: s.optional(s.array(s.lazy(() => addOnRequestSchema))),
  },
  { additionalProperties: s.json() },
);
