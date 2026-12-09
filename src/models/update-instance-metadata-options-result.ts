import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type UpdateInstanceMetadataOptionsResult = {
  operation?: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstanceMetadataOptionsResultSchema: Schema<UpdateInstanceMetadataOptionsResult> =
  s.object<UpdateInstanceMetadataOptionsResult>(
    {
      operation: s.optional(s.lazy(() => operationSchema)),
    },
    { additionalProperties: s.json() },
  );
