import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateRelationalDatabaseFromSnapshotRequest = {
  /**
   * The name to use for your new Lightsail database resource. Constraints: Must contain from 2 to
   * 255 alphanumeric characters, or hyphens. The first and last character must be a letter or
   * number.
   */
  relationalDatabaseName: string;
  /**
   * The Availability Zone in which to create your new database. Use the us-east-2a case-sensitive
   * format. You can get a list of Availability Zones by using the get regions operation. Be sure to
   * add the include relational database Availability Zones parameter to your request.
   */
  availabilityZone?: string;
  /**
   * Specifies the accessibility options for your new database. A value of true specifies a database
   * that is available to resources outside of your Lightsail account. A value of false specifies a
   * database that is available only to your Lightsail resources in the same region as your
   * database.
   */
  publiclyAccessible?: boolean;
  /** The name of the database snapshot from which to create your new database. */
  relationalDatabaseSnapshotName?: string;
  /**
   * The bundle ID for your new database. A bundle describes the performance specifications for your
   * database. You can get a list of database bundle IDs by using the get relational database
   * bundles operation. When creating a new database from a snapshot, you cannot choose a bundle
   * that is smaller than the bundle of the source database.
   */
  relationalDatabaseBundleId?: string;
  /** The name of the source database. */
  sourceRelationalDatabaseName?: string;
  /**
   * The date and time to restore your database from. Constraints: Must be before the latest
   * restorable time for the database. Cannot be specified if the use latest restorable time
   * parameter is true. Specified in Coordinated Universal Time (UTC). Specified in the Unix time
   * format. For example, if you wish to use a restore time of October 1, 2018, at 8 PM UTC, then
   * you input 1538424000 as the restore time.
   */
  restoreTime?: Date;
  /**
   * Specifies whether your database is restored from the latest backup time. A value of true
   * restores from the latest backup time. Default: false Constraints: Cannot be specified if the
   * restore time parameter is provided.
   */
  useLatestRestorableTime?: boolean;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRelationalDatabaseFromSnapshotRequestSchema: Schema<CreateRelationalDatabaseFromSnapshotRequest> =
  s.object<CreateRelationalDatabaseFromSnapshotRequest>(
    {
      relationalDatabaseName: s.string(),
      availabilityZone: s.optional(s.string()),
      publiclyAccessible: s.optional(s.boolean()),
      relationalDatabaseSnapshotName: s.optional(s.string()),
      relationalDatabaseBundleId: s.optional(s.string()),
      sourceRelationalDatabaseName: s.optional(s.string()),
      restoreTime: s.optional(s.dateTime()),
      useLatestRestorableTime: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  );
