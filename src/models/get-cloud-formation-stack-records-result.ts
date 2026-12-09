import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudFormationStackRecordSchema,
  type CloudFormationStackRecord,
} from "./cloud-formation-stack-record.js";

export type GetCloudFormationStackRecordsResult = {
  /** A list of objects describing the CloudFormation stack records. */
  cloudFormationStackRecords?: CloudFormationStackRecord[];
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetCloudFormationStackRecords request and specify the next page token using the
   * pageToken parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCloudFormationStackRecordsResultSchema: Schema<GetCloudFormationStackRecordsResult> =
  s.object<GetCloudFormationStackRecordsResult>(
    {
      cloudFormationStackRecords: s.optional(s.array(s.lazy(() => cloudFormationStackRecordSchema))),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
