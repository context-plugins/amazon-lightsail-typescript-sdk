import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartRelationalDatabaseRequest = {
  /** The name of your database to start. */
  relationalDatabaseName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRelationalDatabaseRequestSchema: Schema<StartRelationalDatabaseRequest> =
  s.object<StartRelationalDatabaseRequest>(
    {
      relationalDatabaseName: s.string(),
    },
    { additionalProperties: s.json() },
  );
