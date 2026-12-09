import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalDatabaseParameterSchema,
  type RelationalDatabaseParameter,
} from "./relational-database-parameter.js";

export type UpdateRelationalDatabaseParametersRequest = {
  /** The name of your database for which to update parameters. */
  relationalDatabaseName: string;
  /** The database parameters to update. */
  parameters: RelationalDatabaseParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRelationalDatabaseParametersRequestSchema: Schema<UpdateRelationalDatabaseParametersRequest> =
  s.object<UpdateRelationalDatabaseParametersRequest>(
    {
      relationalDatabaseName: s.string(),
      parameters: s.array(s.lazy(() => relationalDatabaseParameterSchema)),
    },
    { additionalProperties: s.json() },
  );
