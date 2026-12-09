import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The content type of the request body of account creation requests. The following content types
 * are possible: JSON – The request body is in JSON format. FORM_ENCODED – The request body is form
 * encoded.
 */
export const PayloadTypeWafAcfpConfig = {
  Json: "JSON",
  FormEncoded: "FORM_ENCODED",
} as const;
export type PayloadTypeWafAcfpConfig =
  | (typeof PayloadTypeWafAcfpConfig)[keyof typeof PayloadTypeWafAcfpConfig]
  | (string & {});

export const payloadTypeWafAcfpConfigSchema: EnumSchema<PayloadTypeWafAcfpConfig> =
  s.enumOf<PayloadTypeWafAcfpConfig>(PayloadTypeWafAcfpConfig);
