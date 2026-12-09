import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  payloadTypeWafAcfpConfigSchema,
  type PayloadTypeWafAcfpConfig,
} from "./payload-type-waf-acfp-config.js";
import { wafResponseInspectionSchema, type WafResponseInspection } from "./waf-response-inspection.js";

export type WafAcfpConfig = {
  /**
   * The content type of the request body of account creation requests. The following content types
   * are possible: JSON – The request body is in JSON format. FORM_ENCODED – The request body is
   * form encoded.
   */
  payloadType?: PayloadTypeWafAcfpConfig;
  /**
   * The path of the endpoint that accepts completed account creation forms (for example,
   * /signup/submit). This endpoint must accept POST requests. Constraints: Must start with a
   * forward slash (/). Must contain from 1 to 256 characters.
   */
  creationPath?: string;
  /**
   * The path of the page that displays the account creation form (for example, /signup).
   * Constraints: Must start with a forward slash (/). Must contain from 1 to 256 characters.
   */
  registrationPagePath?: string;
  responseInspection?: WafResponseInspection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafAcfpConfigSchema: Schema<WafAcfpConfig> = s.object<WafAcfpConfig>(
  {
    payloadType: s.optional(s.lazy(() => payloadTypeWafAcfpConfigSchema)),
    creationPath: s.optional(s.string()),
    registrationPagePath: s.optional(s.string()),
    responseInspection: s.optional(s.lazy(() => wafResponseInspectionSchema)),
  },
  { additionalProperties: s.json() },
);
