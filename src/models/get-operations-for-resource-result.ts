import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type GetOperationsForResourceResult = {
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request.
   */
  operations?: Operation[];
  /**
   * (Discontinued) Returns the number of pages of results that remain. In releases prior to June
   * 12, 2017, this parameter returned null by the API. It is now discontinued, and the API returns
   * the next page token parameter instead.
   */
  nextPageCount?: string;
  /**
   * The token to advance to the next page of results from your request. A next page token is not
   * returned if there are no more results to display. To get the next page of results, perform
   * another GetOperationsForResource request and specify the next page token using the pageToken
   * parameter.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOperationsForResourceResultSchema: Schema<GetOperationsForResourceResult> =
  s.object<GetOperationsForResourceResult>(
    {
      operations: s.optional(s.array(s.lazy(() => operationSchema))),
      nextPageCount: s.optional(s.string()),
      nextPageToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
