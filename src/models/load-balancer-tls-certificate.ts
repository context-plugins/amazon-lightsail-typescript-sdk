import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureReasonSchema, type FailureReason } from "./failure-reason.js";
import {
  loadBalancerTlsCertificateDomainValidationRecordSchema,
  type LoadBalancerTlsCertificateDomainValidationRecord,
} from "./load-balancer-tls-certificate-domain-validation-record.js";
import {
  loadBalancerTlsCertificateRenewalSummarySchema,
  type LoadBalancerTlsCertificateRenewalSummary,
} from "./load-balancer-tls-certificate-renewal-summary.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeLoadBalancerTlsCertificateSchema,
  type ResourceTypeLoadBalancerTlsCertificate,
} from "./resource-type-load-balancer-tls-certificate.js";
import { revocationReasonSchema, type RevocationReason } from "./revocation-reason.js";
import {
  statusLoadBalancerTlsCertificateSchema,
  type StatusLoadBalancerTlsCertificate,
} from "./status-load-balancer-tls-certificate.js";
import { tagSchema, type Tag } from "./tag.js";

export type LoadBalancerTlsCertificate = {
  /** The name of the SSL/TLS certificate (my-certificate). */
  name?: string;
  /** The Amazon Resource Name (ARN) of the SSL/TLS certificate. */
  arn?: string;
  /**
   * The support code. Include this code in your email to support when you have questions about your
   * Lightsail load balancer or SSL/TLS certificate. This code enables our support team to look up
   * your Lightsail information more easily.
   */
  supportCode?: string;
  /** The time when you created your SSL/TLS certificate. */
  createdAt?: Date;
  location?: ResourceLocation;
  /**
   * The resource type (LoadBalancerTlsCertificate). Instance - A Lightsail instance (a virtual
   * private server) StaticIp - A static IP address KeyPair - The key pair used to connect to a
   * Lightsail instance InstanceSnapshot - A Lightsail instance snapshot Domain - A DNS zone
   * PeeredVpc - A peered VPC LoadBalancer - A Lightsail load balancer LoadBalancerTlsCertificate -
   * An SSL/TLS certificate associated with a Lightsail load balancer Disk - A Lightsail block
   * storage disk DiskSnapshot - A block storage disk snapshot
   */
  resourceType?: ResourceTypeLoadBalancerTlsCertificate;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The load balancer name where your SSL/TLS certificate is attached. */
  loadBalancerName?: string;
  /** When true, the SSL/TLS certificate is attached to the Lightsail load balancer. */
  isAttached?: boolean;
  /** The validation status of the SSL/TLS certificate. Valid values are below. */
  status?: StatusLoadBalancerTlsCertificate;
  /** The domain name for your SSL/TLS certificate. */
  domainName?: string;
  /**
   * An array of LoadBalancerTlsCertificateDomainValidationRecord objects describing the records.
   */
  domainValidationRecords?: LoadBalancerTlsCertificateDomainValidationRecord[];
  /**
   * The validation failure reason, if any, of the certificate. The following failure reasons are
   * possible: NO_AVAILABLE_CONTACTS - This failure applies to email validation, which is not
   * available for Lightsail certificates. ADDITIONAL_VERIFICATION_REQUIRED - Lightsail requires
   * additional information to process this certificate request. This can happen as a
   * fraud-protection measure, such as when the domain ranks within the Alexa top 1000 websites. To
   * provide the required information, use the AWS Support Center to contact AWS Support. You cannot
   * request a certificate for Amazon-owned domain names su
   */
  failureReason?: FailureReason;
  /** The time when the SSL/TLS certificate was issued. */
  issuedAt?: Date;
  /** The issuer of the certificate. */
  issuer?: string;
  /** The algorithm used to generate the key pair (the public and private key). */
  keyAlgorithm?: string;
  /** The timestamp when the SSL/TLS certificate expires. */
  notAfter?: Date;
  /** The timestamp when the SSL/TLS certificate is first valid. */
  notBefore?: Date;
  renewalSummary?: LoadBalancerTlsCertificateRenewalSummary;
  /**
   * The reason the certificate was revoked. This value is present only when the certificate status
   * is REVOKED.
   */
  revocationReason?: RevocationReason;
  /**
   * The timestamp when the certificate was revoked. This value is present only when the certificate
   * status is REVOKED.
   */
  revokedAt?: Date;
  /** The serial number of the certificate. */
  serial?: string;
  /** The algorithm that was used to sign the certificate. */
  signatureAlgorithm?: string;
  /** The name of the entity that is associated with the public key contained in the certificate. */
  subject?: string;
  /**
   * An array of strings that specify the alternate domains (example2.com) and subdomains
   * (blog.example.com) for the certificate.
   */
  subjectAlternativeNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerTlsCertificateSchema: Schema<LoadBalancerTlsCertificate> =
  s.object<LoadBalancerTlsCertificate>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      supportCode: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      location: s.optional(s.lazy(() => resourceLocationSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeLoadBalancerTlsCertificateSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      loadBalancerName: s.optional(s.string()),
      isAttached: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusLoadBalancerTlsCertificateSchema)),
      domainName: s.optional(s.string()),
      domainValidationRecords: s.optional(
        s.array(s.lazy(() => loadBalancerTlsCertificateDomainValidationRecordSchema)),
      ),
      failureReason: s.optional(s.lazy(() => failureReasonSchema)),
      issuedAt: s.optional(s.dateTime()),
      issuer: s.optional(s.string()),
      keyAlgorithm: s.optional(s.string()),
      notAfter: s.optional(s.dateTime()),
      notBefore: s.optional(s.dateTime()),
      renewalSummary: s.optional(s.lazy(() => loadBalancerTlsCertificateRenewalSummarySchema)),
      revocationReason: s.optional(s.lazy(() => revocationReasonSchema)),
      revokedAt: s.optional(s.dateTime()),
      serial: s.optional(s.string()),
      signatureAlgorithm: s.optional(s.string()),
      subject: s.optional(s.string()),
      subjectAlternativeNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
