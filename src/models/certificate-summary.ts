import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import { tagSchema, type Tag } from "./tag.js";

export type CertificateSummary = {
  /** The Amazon Resource Name (ARN) of the certificate. */
  certificateArn?: string;
  /** The name of the certificate. */
  certificateName?: string;
  /** The domain name of the certificate. */
  domainName?: string;
  certificateDetail?: Certificate;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSummarySchema: Schema<CertificateSummary> = s.object<CertificateSummary>(
  {
    certificateArn: s.optional(s.string()),
    certificateName: s.optional(s.string()),
    domainName: s.optional(s.string()),
    certificateDetail: s.optional(s.lazy(() => certificateSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
