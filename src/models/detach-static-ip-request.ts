import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachStaticIpRequest = {
  /** The name of the static IP to detach from the instance. */
  staticIpName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachStaticIpRequestSchema: Schema<DetachStaticIpRequest> = s.object<DetachStaticIpRequest>(
  {
    staticIpName: s.string(),
  },
  { additionalProperties: s.json() },
);
