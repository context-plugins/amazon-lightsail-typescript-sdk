import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type StartGuiSessionResult = {
  /** The available API operations. */
  operations?: Operation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startGuiSessionResultSchema: Schema<StartGuiSessionResult> = s.object<StartGuiSessionResult>(
  {
    operations: s.optional(s.array(s.lazy(() => operationSchema))),
  },
  { additionalProperties: s.json() },
);
