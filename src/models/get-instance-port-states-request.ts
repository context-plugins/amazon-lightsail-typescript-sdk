import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInstancePortStatesRequest = {
  /** The name of the instance for which to return firewall port states. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstancePortStatesRequestSchema: Schema<GetInstancePortStatesRequest> =
  s.object<GetInstancePortStatesRequest>(
    {
      instanceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
