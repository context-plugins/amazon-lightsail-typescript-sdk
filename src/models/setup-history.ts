import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { setupExecutionDetailsSchema, type SetupExecutionDetails } from "./setup-execution-details.js";
import { setupHistoryResourceSchema, type SetupHistoryResource } from "./setup-history-resource.js";
import { setupRequestSchema, type SetupRequest } from "./setup-request.js";
import { statusSetupHistorySchema, type StatusSetupHistory } from "./status-setup-history.js";

export type SetupHistory = {
  /** A GUID that's used to identify the operation. */
  operationId?: string;
  request?: SetupRequest;
  resource?: SetupHistoryResource;
  /** Describes the full details of the request. */
  executionDetails?: SetupExecutionDetails[];
  /** The status of the request. */
  status?: StatusSetupHistory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setupHistorySchema: Schema<SetupHistory> = s.object<SetupHistory>(
  {
    operationId: s.optional(s.string()),
    request: s.optional(s.lazy(() => setupRequestSchema)),
    resource: s.optional(s.lazy(() => setupHistoryResourceSchema)),
    executionDetails: s.optional(s.array(s.lazy(() => setupExecutionDetailsSchema))),
    status: s.optional(s.lazy(() => statusSetupHistorySchema)),
  },
  { additionalProperties: s.json() },
);
