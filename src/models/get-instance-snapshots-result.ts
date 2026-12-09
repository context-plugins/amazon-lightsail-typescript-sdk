import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSnapshotSchema, type InstanceSnapshot } from "./instance-snapshot.js";

export type GetInstanceSnapshotsResult = {
  /**
   * An array of key-value pairs containing information about the results of your get instance
   * snapshots request.
   */
  instanceSnapshots?: InstanceSnapshot[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetInstanceSnapshots request and specify the next page token using the pageToken
   * parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceSnapshotsResultSchema: Schema<GetInstanceSnapshotsResult> =
  s.object<GetInstanceSnapshotsResult>(
    {
      instanceSnapshots: s.optional(s.array(s.lazy(() => instanceSnapshotSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
