import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The content type of the request body of login requests. The following content types are possible:
 * JSON – The request body is in JSON format. FORM_ENCODED – The request body is form encoded.
 */
export const PayloadType = {
  Json: "JSON",
  FormEncoded: "FORM_ENCODED",
} as const;
export type PayloadType = (typeof PayloadType)[keyof typeof PayloadType] | (string & {});

export const payloadTypeSchema: EnumSchema<PayloadType> = s.enumOf<PayloadType>(PayloadType);
