import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateStatusSchema, type CertificateStatus } from "./certificate-status.js";

export type GetCertificatesRequest = {
  /**
   * The status of the certificates for which to return information. For example, specify ISSUED to
   * return only certificates with an ISSUED status. When omitted, the response includes all of your
   * certificates in the Amazon Web Services Region where the request is made, regardless of their
   * current status.
   */
  certificateStatuses?: CertificateStatus[];
  /**
   * Indicates whether to include detailed information about the certificates in the response. When
   * omitted, the response includes only the certificate names, Amazon Resource Names (ARNs), domain
   * names, and tags.
   */
  includeCertificateDetails?: boolean;
  /**
   * The name for the certificate for which to return information. When omitted, the response
   * includes all of your certificates in the Amazon Web Services Region where the request is made.
   */
  certificateName?: string;
  /**
   * The token to advance to the next page of results from your request. To get a page token,
   * perform an initial GetCertificates request. If your results are paginated, the response will
   * return a next page token that you can specify as the page token in a subsequent request.
   */
  pageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCertificatesRequestSchema: Schema<GetCertificatesRequest> = s.object<GetCertificatesRequest>(
  {
    certificateStatuses: s.optional(s.array(s.lazy(() => certificateStatusSchema))),
    includeCertificateDetails: s.optional(s.boolean()),
    certificateName: s.optional(s.string()),
    pageToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
