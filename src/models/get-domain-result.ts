import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";

export type GetDomainResult = {
  domain?: Domain;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainResultSchema: Schema<GetDomainResult> = s.object<GetDomainResult>(
  {
    domain: s.optional(s.lazy(() => domainSchema)),
  },
  { additionalProperties: s.json() },
);
