import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AllocateStaticIpRequest = {
  /** The name of the static IP address. */
  staticIpName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allocateStaticIpRequestSchema: Schema<AllocateStaticIpRequest> =
  s.object<AllocateStaticIpRequest>(
    {
      staticIpName: s.string(),
    },
    { additionalProperties: s.json() },
  );
