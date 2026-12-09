import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { passwordVersionSchema, type PasswordVersion } from "./password-version.js";

export type GetRelationalDatabaseMasterUserPasswordRequest = {
  /** The name of your database for which to get the master user password. */
  relationalDatabaseName: string;
  /**
   * The password version to return. Specifying CURRENT or PREVIOUS returns the current or previous
   * passwords respectively. Specifying PENDING returns the newest version of the password that will
   * rotate to CURRENT. After the PENDING password rotates to CURRENT, the PENDING password is no
   * longer available. Default: CURRENT
   */
  passwordVersion?: PasswordVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRelationalDatabaseMasterUserPasswordRequestSchema: Schema<GetRelationalDatabaseMasterUserPasswordRequest> =
  s.object<GetRelationalDatabaseMasterUserPasswordRequest>(
    {
      relationalDatabaseName: s.string(),
      passwordVersion: s.optional(s.lazy(() => passwordVersionSchema)),
    },
    { additionalProperties: s.json() },
  );
