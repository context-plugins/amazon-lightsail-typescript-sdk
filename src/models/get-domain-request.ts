import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDomainRequest = {
  /** The domain name for which your want to return information about. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainRequestSchema: Schema<GetDomainRequest> = s.object<GetDomainRequest>(
  {
    domainName: s.string(),
  },
  { additionalProperties: s.json() },
);
