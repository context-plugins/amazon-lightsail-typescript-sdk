import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The minimum TLS protocol version for the SSL/TLS certificate. */
export const ViewerMinimumTlsProtocolVersion = {
  TlSv112016: "TLSv1.1_2016",
  TlSv122018: "TLSv1.2_2018",
  TlSv122019: "TLSv1.2_2019",
  TlSv122021: "TLSv1.2_2021",
} as const;
export type ViewerMinimumTlsProtocolVersion =
  | (typeof ViewerMinimumTlsProtocolVersion)[keyof typeof ViewerMinimumTlsProtocolVersion]
  | (string & {});

export const viewerMinimumTlsProtocolVersionSchema: EnumSchema<ViewerMinimumTlsProtocolVersion> =
  s.enumOf<ViewerMinimumTlsProtocolVersion>(ViewerMinimumTlsProtocolVersion);
