import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the disk snapshot operation. */
export const StateDiskSnapshot = {
  Pending: "pending",
  Completed: "completed",
  Error: "error",
  Unknown: "unknown",
} as const;
export type StateDiskSnapshot = (typeof StateDiskSnapshot)[keyof typeof StateDiskSnapshot] | (string & {});

export const stateDiskSnapshotSchema: EnumSchema<StateDiskSnapshot> =
  s.enumOf<StateDiskSnapshot>(StateDiskSnapshot);
