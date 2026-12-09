import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this parameter to update the minimum TLS protocol version for the SSL/TLS certificate that's
 * attached to the distribution.
 */
export const ViewerMinimumTlsProtocolVersionUpdateDistributionRequest = {
  TlSv112016: "TLSv1.1_2016",
  TlSv122018: "TLSv1.2_2018",
  TlSv122019: "TLSv1.2_2019",
  TlSv122021: "TLSv1.2_2021",
} as const;
export type ViewerMinimumTlsProtocolVersionUpdateDistributionRequest =
  | (typeof ViewerMinimumTlsProtocolVersionUpdateDistributionRequest)[keyof typeof ViewerMinimumTlsProtocolVersionUpdateDistributionRequest]
  | (string & {});

export const viewerMinimumTlsProtocolVersionUpdateDistributionRequestSchema: EnumSchema<ViewerMinimumTlsProtocolVersionUpdateDistributionRequest> =
  s.enumOf<ViewerMinimumTlsProtocolVersionUpdateDistributionRequest>(
    ViewerMinimumTlsProtocolVersionUpdateDistributionRequest,
  );
