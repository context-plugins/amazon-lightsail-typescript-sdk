import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the CloudFormation stack record. */
export const State = {
  Started: "Started",
  Succeeded: "Succeeded",
  Failed: "Failed",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
