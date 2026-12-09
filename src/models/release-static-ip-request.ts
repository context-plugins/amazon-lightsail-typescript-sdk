import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReleaseStaticIpRequest = {
  /** The name of the static IP to delete. */
  staticIpName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const releaseStaticIpRequestSchema: Schema<ReleaseStaticIpRequest> = s.object<ReleaseStaticIpRequest>(
  {
    staticIpName: s.string(),
  },
  { additionalProperties: s.json() },
);
