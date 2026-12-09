import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instancePortStateSchema, type InstancePortState } from "./instance-port-state.js";

export type GetInstancePortStatesResult = {
  /** An array of objects that describe the firewall port states for the specified instance. */
  portStates?: InstancePortState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstancePortStatesResultSchema: Schema<GetInstancePortStatesResult> =
  s.object<GetInstancePortStatesResult>(
    {
      portStates: s.optional(s.array(s.lazy(() => instancePortStateSchema))),
    },
    { additionalProperties: s.json() },
  );
