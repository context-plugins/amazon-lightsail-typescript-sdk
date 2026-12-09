import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSummarySchema, type CertificateSummary } from "./certificate-summary.js";

export type GetCertificatesResult = {
  /** An object that describes certificates. */
  certificates?: CertificateSummary[];
  /**
   * If NextPageToken is returned there are more results available. The value of NextPageToken is a
   * unique pagination token for each page. Make the call again using the returned token to retrieve
   * the next page. Keep all other arguments unchanged.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCertificatesResultSchema: Schema<GetCertificatesResult> = s.object<GetCertificatesResult>(
  {
    certificates: s.optional(s.array(s.lazy(() => certificateSummarySchema))),
    nextPageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
