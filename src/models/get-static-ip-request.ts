import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStaticIpRequest = {
  /** The name of the static IP in Lightsail. */
  staticIpName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStaticIpRequestSchema: Schema<GetStaticIpRequest> = s.object<GetStaticIpRequest>(
  {
    staticIpName: s.string(),
  },
  { additionalProperties: s.json() },
);
