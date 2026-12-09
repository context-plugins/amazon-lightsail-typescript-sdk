import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RebootRelationalDatabaseRequest = {
  /** The name of your database to reboot. */
  relationalDatabaseName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rebootRelationalDatabaseRequestSchema: Schema<RebootRelationalDatabaseRequest> =
  s.object<RebootRelationalDatabaseRequest>(
    {
      relationalDatabaseName: s.string(),
    },
    { additionalProperties: s.json() },
  );
