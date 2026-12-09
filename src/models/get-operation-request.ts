import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOperationRequest = {
  /** A GUID used to identify the operation. */
  operationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOperationRequestSchema: Schema<GetOperationRequest> = s.object<GetOperationRequest>(
  {
    operationId: s.string(),
  },
  { additionalProperties: s.json() },
);
