import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachCertificateFromDistributionRequest = {
  /**
   * The name of the distribution from which to detach the certificate. Use the GetDistributions
   * action to get a list of distribution names that you can specify.
   */
  distributionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachCertificateFromDistributionRequestSchema: Schema<DetachCertificateFromDistributionRequest> =
  s.object<DetachCertificateFromDistributionRequest>(
    {
      distributionName: s.string(),
    },
    { additionalProperties: s.json() },
  );
