import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCertificateRequest = {
  /**
   * The name of the certificate to delete. Use the GetCertificates action to get a list of
   * certificate names that you can specify.
   */
  certificateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCertificateRequestSchema: Schema<DeleteCertificateRequest> =
  s.object<DeleteCertificateRequest>(
    {
      certificateName: s.string(),
    },
    { additionalProperties: s.json() },
  );
