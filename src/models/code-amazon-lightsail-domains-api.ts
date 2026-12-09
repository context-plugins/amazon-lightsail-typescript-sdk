import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code for the name servers update. Following are the possible values: SUCCEEDED - The
 * name server records were successfully updated. PENDING - The name server record update is in
 * progress. FAILED - The name server record update failed. STARTED - The automatic name server
 * record update started.
 */
export const CodeAmazonLightsailDomainsApi = {
  Succeeded: "SUCCEEDED",
  Pending: "PENDING",
  Failed: "FAILED",
  Started: "STARTED",
} as const;
export type CodeAmazonLightsailDomainsApi =
  | (typeof CodeAmazonLightsailDomainsApi)[keyof typeof CodeAmazonLightsailDomainsApi]
  | (string & {});

export const codeAmazonLightsailDomainsApiSchema: EnumSchema<CodeAmazonLightsailDomainsApi> =
  s.enumOf<CodeAmazonLightsailDomainsApi>(CodeAmazonLightsailDomainsApi);
