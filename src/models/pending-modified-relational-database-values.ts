import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingModifiedRelationalDatabaseValues = {
  /** The password for the master user of the database. */
  masterUserPassword?: string;
  /** The database engine version. */
  engineVersion?: string;
  /** A Boolean value indicating whether automated backup retention is enabled. */
  backupRetentionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingModifiedRelationalDatabaseValuesSchema: Schema<PendingModifiedRelationalDatabaseValues> =
  s.object<PendingModifiedRelationalDatabaseValues>(
    {
      masterUserPassword: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      backupRetentionEnabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
