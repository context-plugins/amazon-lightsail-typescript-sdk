import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { distributionBundleSchema, type DistributionBundle } from "./distribution-bundle.js";

export type GetDistributionBundlesResult = {
  /** An object that describes a distribution bundle. */
  bundles?: DistributionBundle[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionBundlesResultSchema: Schema<GetDistributionBundlesResult> =
  s.object<GetDistributionBundlesResult>(
    {
      bundles: s.optional(s.array(s.lazy(() => distributionBundleSchema))),
    },
    { additionalProperties: s.json() },
  );
