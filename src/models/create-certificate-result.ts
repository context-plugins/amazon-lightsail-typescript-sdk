import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSummarySchema, type CertificateSummary } from "./certificate-summary.js";
import { operationSchema, type Operation } from "./operation.js";

export type CreateCertificateResult = {
  certificate?: CertificateSummary;
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request.
   */
  operations?: Operation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCertificateResultSchema: Schema<CreateCertificateResult> =
  s.object<CreateCertificateResult>(
    {
      certificate: s.optional(s.lazy(() => certificateSummarySchema)),
      operations: s.optional(s.array(s.lazy(() => operationSchema))),
    },
    { additionalProperties: s.json() },
  );
