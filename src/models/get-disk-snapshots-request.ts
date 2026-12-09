import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDiskSnapshotsRequest = {
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetDiskSnapshots request. If your results are paginated, the response will
   * return a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDiskSnapshotsRequestSchema: Schema<GetDiskSnapshotsRequest> =
  s.object<GetDiskSnapshotsRequest>(
    {
      pageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
