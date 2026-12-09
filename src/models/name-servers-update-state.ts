import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonLightsailDomainsApiSchema,
  type CodeAmazonLightsailDomainsApi,
} from "./code-amazon-lightsail-domains-api.js";

export type NameServersUpdateState = {
  /**
   * The status code for the name servers update. Following are the possible values: SUCCEEDED - The
   * name server records were successfully updated. PENDING - The name server record update is in
   * progress. FAILED - The name server record update failed. STARTED - The automatic name server
   * record update started.
   */
  code?: CodeAmazonLightsailDomainsApi;
  /** The message that describes the reason for the status code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nameServersUpdateStateSchema: Schema<NameServersUpdateState> = s.object<NameServersUpdateState>(
  {
    code: s.optional(s.lazy(() => codeAmazonLightsailDomainsApiSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
