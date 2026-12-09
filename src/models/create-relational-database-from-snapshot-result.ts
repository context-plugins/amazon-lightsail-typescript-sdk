import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type CreateRelationalDatabaseFromSnapshotResult = {
  /**
   * An array of objects that describe the result of the action, such as the status of the request,
   * the timestamp of the request, and the resources affected by the request.
   */
  operations?: Operation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRelationalDatabaseFromSnapshotResultSchema: Schema<CreateRelationalDatabaseFromSnapshotResult> =
  s.object<CreateRelationalDatabaseFromSnapshotResult>(
    {
      operations: s.optional(s.array(s.lazy(() => operationSchema))),
    },
    { additionalProperties: s.json() },
  );
