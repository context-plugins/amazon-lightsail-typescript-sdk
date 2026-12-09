import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainEntrySchema, type DomainEntry } from "./domain-entry.js";

export type CreateDomainEntryRequest = {
  /** The domain name (example.com) for which you want to create the domain entry. */
  domainName: string;
  domainEntry: DomainEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDomainEntryRequestSchema: Schema<CreateDomainEntryRequest> =
  s.object<CreateDomainEntryRequest>(
    {
      domainName: s.string(),
      domainEntry: domainEntrySchema,
    },
    { additionalProperties: s.json() },
  );
