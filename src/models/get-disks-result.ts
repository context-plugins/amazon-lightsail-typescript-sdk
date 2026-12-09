import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSchema, type Disk } from "./disk.js";

export type GetDisksResult = {
  /** An array of objects containing information about all block storage disks. */
  disks?: Disk[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetDisks request and specify the next page token using the pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDisksResultSchema: Schema<GetDisksResult> = s.object<GetDisksResult>(
  {
    disks: s.optional(s.array(s.lazy(() => diskSchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
