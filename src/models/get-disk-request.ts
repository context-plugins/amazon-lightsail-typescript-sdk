import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDiskRequest = {
  /** The name of the disk (my-disk). */
  diskName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiskRequestSchema: Schema<GetDiskRequest> = s.object<GetDiskRequest>(
  {
    diskName: s.string(),
  },
  { additionalProperties: s.json() },
);
