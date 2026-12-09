import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateCertificateRequest = {
  /** The name for the certificate. */
  certificateName: string;
  /** The domain name (example.com) for the certificate. */
  domainName: string;
  /**
   * An array of strings that specify the alternate domains (example2.com) and subdomains
   * (blog.example.com) for the certificate. You can specify a maximum of nine alternate domains (in
   * addition to the primary domain name). Wildcard domain entries (*.example.com) are not
   * supported.
   */
  subjectAlternativeNames?: string[];
  /**
   * The tag keys and optional values to add to the certificate during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCertificateRequestSchema: Schema<CreateCertificateRequest> =
  s.object<CreateCertificateRequest>(
    {
      certificateName: s.string(),
      domainName: s.string(),
      subjectAlternativeNames: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
