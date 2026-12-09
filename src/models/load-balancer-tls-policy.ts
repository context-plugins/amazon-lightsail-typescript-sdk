import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoadBalancerTlsPolicy = {
  /** The name of the TLS security policy. */
  name?: string;
  /** A Boolean value that indicates whether the TLS security policy is the default. */
  isDefault?: boolean;
  /** The description of the TLS security policy. */
  description?: string;
  /** The protocols used in a given TLS security policy. */
  protocols?: string[];
  /** The ciphers used by the TLS security policy. The ciphers are listed in order of preference. */
  ciphers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsPolicySchema: Schema<LoadBalancerTlsPolicy> = s.object<LoadBalancerTlsPolicy>(
  {
    name: s.optional(s.string()),
    isDefault: s.optional(s.boolean()),
    description: s.optional(s.string()),
    protocols: s.optional(s.array(s.string())),
    ciphers: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
