import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeRelationalDatabaseSnapshotSchema,
  type ResourceTypeRelationalDatabaseSnapshot,
} from "./resource-type-relational-database-snapshot.js";
import { tagSchema, type Tag } from "./tag.js";

export type RelationalDatabaseSnapshot = {
  /** The name of the database snapshot. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the database snapshot. */
  arn?: string;
  /**
   * The support code for the database snapshot. Include this code in your email to support when you
   * have questions about a database snapshot in Lightsail. This code enables our support team to
   * look up your Lightsail information more easily.
   */
  supportCode?: string;
  /** The timestamp when the database snapshot was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type. */
  resourceType?: ResourceTypeRelationalDatabaseSnapshot;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /** The software of the database snapshot (for example, MySQL) */
  engine?: string;
  /** The database engine version for the database snapshot (for example, 5.7.23). */
  engineVersion?: string;
  /** The size of the disk in GB (for example, 32) for the database snapshot. */
  sizeInGb?: number;
  /** The state of the database snapshot. */
  state?: string;
  /** The name of the source database from which the database snapshot was created. */
  fromRelationalDatabaseName?: string;
  /**
   * The Amazon Resource Name (ARN) of the database from which the database snapshot was created.
   */
  fromRelationalDatabaseArn?: string;
  /** The bundle ID of the database from which the database snapshot was created. */
  fromRelationalDatabaseBundleId?: string;
  /**
   * The blueprint ID of the database from which the database snapshot was created. A blueprint
   * describes the major engine version of a database.
   */
  fromRelationalDatabaseBlueprintId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseSnapshotSchema: Schema<RelationalDatabaseSnapshot> =
  s.object<RelationalDatabaseSnapshot>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      supportCode: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      location: s.optional(s.lazy(() => resourceLocationSchema)),
      resourceType: s.optional(s.lazy(() => resourceTypeRelationalDatabaseSnapshotSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      sizeInGb: s.optional(s.int()),
      state: s.optional(s.string()),
      fromRelationalDatabaseName: s.optional(s.string()),
      fromRelationalDatabaseArn: s.optional(s.string()),
      fromRelationalDatabaseBundleId: s.optional(s.string()),
      fromRelationalDatabaseBlueprintId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
