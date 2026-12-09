import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staticIpSchema, type StaticIp } from "./static-ip.js";

export type GetStaticIpResult = {
  staticIp?: StaticIp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStaticIpResultSchema: Schema<GetStaticIpResult> = s.object<GetStaticIpResult>(
  {
    staticIp: s.optional(s.lazy(() => staticIpSchema)),
  },
  { additionalProperties: s.json() },
);
