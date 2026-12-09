import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSnapshotSchema, type DiskSnapshot } from "./disk-snapshot.js";

export type GetDiskSnapshotsResult = {
  /** An array of objects containing information about all block storage disk snapshots. */
  diskSnapshots?: DiskSnapshot[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetDiskSnapshots request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiskSnapshotsResultSchema: Schema<GetDiskSnapshotsResult> = s.object<GetDiskSnapshotsResult>(
  {
    diskSnapshots: s.optional(s.array(s.lazy(() => diskSnapshotSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
