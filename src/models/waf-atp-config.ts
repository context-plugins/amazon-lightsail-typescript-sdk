import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payloadTypeSchema, type PayloadType } from "./payload-type.js";
import { wafResponseInspectionSchema, type WafResponseInspection } from "./waf-response-inspection.js";

export type WafAtpConfig = {
  /**
   * The path of the login endpoint of your application (for example, /login). Login paths that
   * start with the path that you specify are a match. Constraints: Must start with a forward slash
   * (/). Must contain from 1 to 256 characters.
   */
  loginPath?: string;
  /**
   * The content type of the request body of login requests. The following content types are
   * possible: JSON – The request body is in JSON format. FORM_ENCODED – The request body is form
   * encoded.
   */
  payloadType?: PayloadType;
  /**
   * The name of the field in the request body that contains the username (for example, /username
   * for JSON or username for FORM_ENCODED). Constraints: For a JSON payload, must be a JSON pointer
   * that starts with a forward slash (/). Must contain from 1 to 512 characters.
   */
  usernameField?: string;
  /**
   * The name of the field in the request body that contains the password (for example, /password
   * for JSON or password for FORM_ENCODED). Constraints: For a JSON payload, must be a JSON pointer
   * that starts with a forward slash (/). Must contain from 1 to 512 characters.
   */
  passwordField?: string;
  responseInspection?: WafResponseInspection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafAtpConfigSchema: Schema<WafAtpConfig> = s.object<WafAtpConfig>(
  {
    loginPath: s.optional(s.string()),
    payloadType: s.optional(s.lazy(() => payloadTypeSchema)),
    usernameField: s.optional(s.string()),
    passwordField: s.optional(s.string()),
    responseInspection: s.optional(s.lazy(() => wafResponseInspectionSchema)),
  },
  { additionalProperties: s.json() },
);
