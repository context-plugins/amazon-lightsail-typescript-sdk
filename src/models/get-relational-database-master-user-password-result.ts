import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRelationalDatabaseMasterUserPasswordResult = {
  /** The master user password for the password version specified. */
  masterUserPassword?: string;
  /** The timestamp when the specified version of the master user password was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseMasterUserPasswordResultSchema: Schema<GetRelationalDatabaseMasterUserPasswordResult> =
  s.object<GetRelationalDatabaseMasterUserPasswordResult>(
    {
      masterUserPassword: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
