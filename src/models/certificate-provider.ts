import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Certificate Authority (CA) that issues the SSL/TLS certificate. */
export const CertificateProvider = {
  LetsEncrypt: "LetsEncrypt",
} as const;
export type CertificateProvider =
  | (typeof CertificateProvider)[keyof typeof CertificateProvider]
  | (string & {});

export const certificateProviderSchema: EnumSchema<CertificateProvider> =
  s.enumOf<CertificateProvider>(CertificateProvider);
