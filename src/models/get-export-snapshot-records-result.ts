import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportSnapshotRecordSchema, type ExportSnapshotRecord } from "./export-snapshot-record.js";

export type GetExportSnapshotRecordsResult = {
  /** A list of objects describing the export snapshot records. */
  exportSnapshotRecords?: ExportSnapshotRecord[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetExportSnapshotRecords request and specify the next page token using the pageToken
   * parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExportSnapshotRecordsResultSchema: Schema<GetExportSnapshotRecordsResult> =
  s.object<GetExportSnapshotRecordsResult>(
    {
      exportSnapshotRecords: s.optional(s.array(s.lazy(() => exportSnapshotRecordSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
