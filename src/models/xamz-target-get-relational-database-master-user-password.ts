import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRelationalDatabaseMasterUserPassword = {
  Lightsail20161128GetRelationalDatabaseMasterUserPassword:
    "Lightsail_20161128.GetRelationalDatabaseMasterUserPassword",
} as const;
export type XAmzTargetGetRelationalDatabaseMasterUserPassword =
  | (typeof XAmzTargetGetRelationalDatabaseMasterUserPassword)[keyof typeof XAmzTargetGetRelationalDatabaseMasterUserPassword]
  | (string & {});

export const xAmzTargetGetRelationalDatabaseMasterUserPasswordSchema: EnumSchema<XAmzTargetGetRelationalDatabaseMasterUserPassword> =
  s.enumOf<XAmzTargetGetRelationalDatabaseMasterUserPassword>(
    XAmzTargetGetRelationalDatabaseMasterUserPassword,
  );
