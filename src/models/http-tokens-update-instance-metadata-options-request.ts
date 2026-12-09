import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of token usage for your instance metadata requests. If the parameter is not specified
 * in the request, the default state is optional. If the state is optional, you can choose whether
 * to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM
 * role credentials without a token, the version 1.0 role credentials are returned. If you retrieve
 * the IAM role credentials by using a valid signed token, the version 2.0 role credentials are
 * returned. If the state is required, you must send a signed token header with all instance
 * metadata retrieval requests. I
 */
export const HttpTokensUpdateInstanceMetadataOptionsRequest = {
  Optional: "optional",
  Required: "required",
} as const;
export type HttpTokensUpdateInstanceMetadataOptionsRequest =
  | (typeof HttpTokensUpdateInstanceMetadataOptionsRequest)[keyof typeof HttpTokensUpdateInstanceMetadataOptionsRequest]
  | (string & {});

export const httpTokensUpdateInstanceMetadataOptionsRequestSchema: EnumSchema<HttpTokensUpdateInstanceMetadataOptionsRequest> =
  s.enumOf<HttpTokensUpdateInstanceMetadataOptionsRequest>(HttpTokensUpdateInstanceMetadataOptionsRequest);
