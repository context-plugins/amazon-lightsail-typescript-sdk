import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAutoSnapshotsRequest = {
  /** The name of the source instance or disk from which to get automatic snapshot information. */
  resourceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutoSnapshotsRequestSchema: Schema<GetAutoSnapshotsRequest> =
  s.object<GetAutoSnapshotsRequest>(
    {
      resourceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
