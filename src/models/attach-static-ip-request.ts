import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachStaticIpRequest = {
  /** The name of the static IP. */
  staticIpName: string;
  /** The instance name to which you want to attach the static IP address. */
  instanceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachStaticIpRequestSchema: Schema<AttachStaticIpRequest> = s.object<AttachStaticIpRequest>(
  {
    staticIpName: s.string(),
    instanceName: s.string(),
  },
  { additionalProperties: s.json() },
);
