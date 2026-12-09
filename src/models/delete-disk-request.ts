import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDiskRequest = {
  /** The unique name of the disk you want to delete (my-disk). */
  diskName: string;
  /** A Boolean value to indicate whether to delete all add-ons for the disk. */
  forceDeleteAddOns?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDiskRequestSchema: Schema<DeleteDiskRequest> = s.object<DeleteDiskRequest>(
  {
    diskName: s.string(),
    forceDeleteAddOns: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
