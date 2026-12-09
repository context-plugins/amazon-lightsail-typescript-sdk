import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the instance port is open or closed. The port state for Lightsail instances is
 * always open.
 */
export const StateInstancePortState = {
  Open: "open",
  Closed: "closed",
} as const;
export type StateInstancePortState =
  | (typeof StateInstancePortState)[keyof typeof StateInstancePortState]
  | (string & {});

export const stateInstancePortStateSchema: EnumSchema<StateInstancePortState> =
  s.enumOf<StateInstancePortState>(StateInstancePortState);
