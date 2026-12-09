import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateProviderSchema, type CertificateProvider } from "./certificate-provider.js";

export type SetupRequest = {
  /** The name of the Lightsail instance. */
  instanceName?: string;
  /** The name of the domain and subdomains that the SSL/TLS certificate secures. */
  domainNames?: string[];
  /** The Certificate Authority (CA) that issues the SSL/TLS certificate. */
  certificateProvider?: CertificateProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setupRequestSchema: Schema<SetupRequest> = s.object<SetupRequest>(
  {
    instanceName: s.optional(s.string()),
    domainNames: s.optional(s.array(s.string())),
    certificateProvider: s.optional(s.lazy(() => certificateProviderSchema)),
  },
  { additionalProperties: s.json() },
);
