import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";

export type GetInstanceStateResult = {
  state?: InstanceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceStateResultSchema: Schema<GetInstanceStateResult> = s.object<GetInstanceStateResult>(
  {
    state: s.optional(s.lazy(() => instanceStateSchema)),
  },
  { additionalProperties: s.json() },
);
