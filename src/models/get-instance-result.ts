import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type GetInstanceResult = {
  instance?: Instance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceResultSchema: Schema<GetInstanceResult> = s.object<GetInstanceResult>(
  {
    instance: s.optional(s.lazy(() => instanceSchema)),
  },
  { additionalProperties: s.json() },
);
