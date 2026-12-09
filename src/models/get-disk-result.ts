import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSchema, type Disk } from "./disk.js";

export type GetDiskResult = {
  disk?: Disk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiskResultSchema: Schema<GetDiskResult> = s.object<GetDiskResult>(
  {
    disk: s.optional(s.lazy(() => diskSchema)),
  },
  { additionalProperties: s.json() },
);
