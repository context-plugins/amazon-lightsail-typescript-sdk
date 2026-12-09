import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainEntrySchema, type DomainEntry } from "./domain-entry.js";

export type UpdateDomainEntryRequest = {
  /** The name of the domain recordset to update. */
  domainName: string;
  domainEntry: DomainEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainEntryRequestSchema: Schema<UpdateDomainEntryRequest> =
  s.object<UpdateDomainEntryRequest>(
    {
      domainName: s.string(),
      domainEntry: domainEntrySchema,
    },
    { additionalProperties: s.json() },
  );
