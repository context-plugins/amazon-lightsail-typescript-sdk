import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachDiskRequest = {
  /** The unique name of the disk you want to detach from your instance (my-disk). */
  diskName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachDiskRequestSchema: Schema<DetachDiskRequest> = s.object<DetachDiskRequest>(
  {
    diskName: s.string(),
  },
  { additionalProperties: s.json() },
);
