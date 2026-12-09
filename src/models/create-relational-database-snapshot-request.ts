import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateRelationalDatabaseSnapshotRequest = {
  /** The name of the database on which to base your new snapshot. */
  relationalDatabaseName: string;
  /**
   * The name for your new database snapshot. Constraints: Must contain from 2 to 255 alphanumeric
   * characters, or hyphens. The first and last character must be a letter or number.
   */
  relationalDatabaseSnapshotName: string;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRelationalDatabaseSnapshotRequestSchema: Schema<CreateRelationalDatabaseSnapshotRequest> =
  s.object<CreateRelationalDatabaseSnapshotRequest>(
    {
      relationalDatabaseName: s.string(),
      relationalDatabaseSnapshotName: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
