import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled. If the
 * value is disabled, you cannot access your instance metadata.
 */
export const HttpEndpoint = {
  Disabled: "disabled",
  Enabled: "enabled",
} as const;
export type HttpEndpoint = (typeof HttpEndpoint)[keyof typeof HttpEndpoint] | (string & {});

export const httpEndpointSchema: EnumSchema<HttpEndpoint> = s.enumOf<HttpEndpoint>(HttpEndpoint);
