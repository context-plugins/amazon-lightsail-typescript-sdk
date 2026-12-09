import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state the snapshot is in. */
export const StateInstanceSnapshot = {
  Pending: "pending",
  Error: "error",
  Available: "available",
} as const;
export type StateInstanceSnapshot =
  | (typeof StateInstanceSnapshot)[keyof typeof StateInstanceSnapshot]
  | (string & {});

export const stateInstanceSnapshotSchema: EnumSchema<StateInstanceSnapshot> =
  s.enumOf<StateInstanceSnapshot>(StateInstanceSnapshot);
