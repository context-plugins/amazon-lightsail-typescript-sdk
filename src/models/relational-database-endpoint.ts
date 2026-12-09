import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationalDatabaseEndpoint = {
  /** Specifies the port that the database is listening on. */
  port?: number;
  /** Specifies the DNS address of the database. */
  address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseEndpointSchema: Schema<RelationalDatabaseEndpoint> =
  s.object<RelationalDatabaseEndpoint>(
    {
      port: s.optional(s.int()),
      address: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
