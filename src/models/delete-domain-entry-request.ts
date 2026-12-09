import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainEntrySchema, type DomainEntry } from "./domain-entry.js";

export type DeleteDomainEntryRequest = {
  /** The name of the domain entry to delete. */
  domainName: string;
  domainEntry: DomainEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDomainEntryRequestSchema: Schema<DeleteDomainEntryRequest> =
  s.object<DeleteDomainEntryRequest>(
    {
      domainName: s.string(),
      domainEntry: domainEntrySchema,
    },
    { additionalProperties: s.json() },
  );
