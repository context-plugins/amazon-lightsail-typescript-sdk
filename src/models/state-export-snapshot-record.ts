import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the export snapshot record. */
export const StateExportSnapshotRecord = {
  Started: "Started",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type StateExportSnapshotRecord =
  | (typeof StateExportSnapshotRecord)[keyof typeof StateExportSnapshotRecord]
  | (string & {});

export const stateExportSnapshotRecordSchema: EnumSchema<StateExportSnapshotRecord> =
  s.enumOf<StateExportSnapshotRecord>(StateExportSnapshotRecord);
