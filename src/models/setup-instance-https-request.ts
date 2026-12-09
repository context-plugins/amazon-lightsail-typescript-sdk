import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetupInstanceHttpsRequest = {
  /** The name of the Lightsail instance. */
  instanceName: string;
  /** The contact method for SSL/TLS certificate renewal alerts. You can enter one email address. */
  emailAddress: string;
  /** The name of the domain and subdomains that were specified for the SSL/TLS certificate. */
  domainNames: string[];
  /** The certificate authority that issues the SSL/TLS certificate. @default "LetsEncrypt" */
  certificateProvider?: "LetsEncrypt";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setupInstanceHttpsRequestSchema: Schema<SetupInstanceHttpsRequest> =
  s.object<SetupInstanceHttpsRequest>(
    {
      instanceName: s.string(),
      emailAddress: s.string(),
      domainNames: s.array(s.string()),
      certificateProvider: s.defaulted(s.literal("LetsEncrypt"), "LetsEncrypt"),
    },
    { additionalProperties: s.json() },
  );
