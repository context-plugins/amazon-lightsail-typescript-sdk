import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainValidationRecordSchema, type DomainValidationRecord } from "./domain-validation-record.js";
import { renewalSummarySchema, type RenewalSummary } from "./renewal-summary.js";
import { statusCertificateSchema, type StatusCertificate } from "./status-certificate.js";
import { tagSchema, type Tag } from "./tag.js";

export type Certificate = {
  /** The Amazon Resource Name (ARN) of the certificate. */
  arn?: string;
  /** The name of the certificate (my-certificate). */
  name?: string;
  /** The domain name of the certificate. */
  domainName?: string;
  /** The validation status of the certificate. */
  status?: StatusCertificate;
  /** The serial number of the certificate. */
  serialNumber?: string;
  /**
   * An array of strings that specify the alternate domains (example2.com) and subdomains
   * (blog.example.com) of the certificate.
   */
  subjectAlternativeNames?: string[];
  /** An array of objects that describe the domain validation records of the certificate. */
  domainValidationRecords?: DomainValidationRecord[];
  /**
   * The validation failure reason, if any, of the certificate. The following failure reasons are
   * possible: NO_AVAILABLE_CONTACTS - This failure applies to email validation, which is not
   * available for Lightsail certificates. ADDITIONAL_VERIFICATION_REQUIRED - Lightsail requires
   * additional information to process this certificate request. This can happen as a
   * fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To
   * provide the required information, use the Amazon Web Services Support Center to contact Amazon
   * Web Services Support. You cannot request a certificate
   */
  requestFailureReason?: string;
  /** The number of Lightsail resources that the certificate is attached to. */
  inUseResourceCount?: number;
  /**
   * The algorithm used to generate the key pair (the public and private key) of the certificate.
   */
  keyAlgorithm?: string;
  /** The timestamp when the certificate was created. */
  createdAt?: Date;
  /** The timestamp when the certificate was issued. */
  issuedAt?: Date;
  /** The certificate authority that issued the certificate. */
  issuerCa?: string;
  /** The timestamp when the certificate is first valid. */
  notBefore?: Date;
  /** The timestamp when the certificate expires. */
  notAfter?: Date;
  /** The renewal eligibility of the certificate. */
  eligibleToRenew?: string;
  renewalSummary?: RenewalSummary;
  /**
   * The timestamp when the certificate was revoked. This value is present only when the certificate
   * status is REVOKED.
   */
  revokedAt?: Date;
  /**
   * The reason the certificate was revoked. This value is present only when the certificate status
   * is REVOKED.
   */
  revocationReason?: string;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /**
   * The support code. Include this code in your email to support when you have questions about your
   * Lightsail certificate. This code enables our support team to look up your Lightsail information
   * more easily.
   */
  supportCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    domainName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusCertificateSchema)),
    serialNumber: s.optional(s.string()),
    subjectAlternativeNames: s.optional(s.array(s.string())),
    domainValidationRecords: s.optional(s.array(s.lazy(() => domainValidationRecordSchema))),
    requestFailureReason: s.optional(s.string()),
    inUseResourceCount: s.optional(s.int()),
    keyAlgorithm: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    issuedAt: s.optional(s.dateTime()),
    issuerCa: s.optional(s.string()),
    notBefore: s.optional(s.dateTime()),
    notAfter: s.optional(s.dateTime()),
    eligibleToRenew: s.optional(s.string()),
    renewalSummary: s.optional(s.lazy(() => renewalSummarySchema)),
    revokedAt: s.optional(s.dateTime()),
    revocationReason: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    supportCode: s.optional(s.string()),
    _keysMap: {
      issuerCa: "issuerCA",
    },
  },
  { additionalProperties: s.json() },
);
