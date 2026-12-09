import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDomainRequest = {
  /** The specific domain name to delete. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDomainRequestSchema: Schema<DeleteDomainRequest> = s.object<DeleteDomainRequest>(
  {
    domainName: s.string(),
  },
  { additionalProperties: s.json() },
);
