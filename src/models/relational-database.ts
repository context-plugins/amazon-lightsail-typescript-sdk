import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pendingMaintenanceActionSchema,
  type PendingMaintenanceAction,
} from "./pending-maintenance-action.js";
import {
  pendingModifiedRelationalDatabaseValuesSchema,
  type PendingModifiedRelationalDatabaseValues,
} from "./pending-modified-relational-database-values.js";
import {
  relationalDatabaseEndpointSchema,
  type RelationalDatabaseEndpoint,
} from "./relational-database-endpoint.js";
import {
  relationalDatabaseHardwareSchema,
  type RelationalDatabaseHardware,
} from "./relational-database-hardware.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeRelationalDatabaseSchema,
  type ResourceTypeRelationalDatabase,
} from "./resource-type-relational-database.js";
import { tagSchema, type Tag } from "./tag.js";

export type RelationalDatabase = {
  /** The unique name of the database resource in Lightsail. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the database. */
  arn?: string;
  /**
   * The support code for the database. Include this code in your email to support when you have
   * questions about a database in Lightsail. This code enables our support team to look up your
   * Lightsail information more easily.
   */
  supportCode?: string;
  /** The timestamp when the database was created. Formatted in Unix time. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type for the database (for example, RelationalDatabase). */
  resourceType?: ResourceTypeRelationalDatabase;
  /**
   * The tag keys and optional values for the resource. For more information about tags in
   * Lightsail, see the Amazon Lightsail Developer Guide.
   */
  tags?: Tag[];
  /**
   * The blueprint ID for the database. A blueprint describes the major engine version of a
   * database.
   */
  relationalDatabaseBlueprintId?: string;
  /**
   * The bundle ID for the database. A bundle describes the performance specifications for your
   * database.
   */
  relationalDatabaseBundleId?: string;
  /** The name of the master database created when the Lightsail database resource is created. */
  masterDatabaseName?: string;
  hardware?: RelationalDatabaseHardware;
  /** Describes the current state of the database. */
  state?: string;
  /**
   * Describes the secondary Availability Zone of a high availability database. The secondary
   * database is used for failover support of a high availability database.
   */
  secondaryAvailabilityZone?: string;
  /** A Boolean value indicating whether automated backup retention is enabled for the database. */
  backupRetentionEnabled?: boolean;
  pendingModifiedValues?: PendingModifiedRelationalDatabaseValues;
  /** The database software (for example, MySQL). */
  engine?: string;
  /** The database engine version (for example, 5.7.23). */
  engineVersion?: string;
  /** The latest point in time to which the database can be restored. Formatted in Unix time. */
  latestRestorableTime?: Date;
  /** The master user name of the database. */
  masterUsername?: string;
  /** The status of parameter updates for the database. */
  parameterApplyStatus?: string;
  /**
   * The daily time range during which automated backups are created for the database (for example,
   * 16:00-16:30).
   */
  preferredBackupWindow?: string;
  /**
   * The weekly time range during which system maintenance can occur on the database. In the format
   * ddd:hh24:mi-ddd:hh24:mi. For example, Tue:17:00-Tue:17:30.
   */
  preferredMaintenanceWindow?: string;
  /** A Boolean value indicating whether the database is publicly accessible. */
  publiclyAccessible?: boolean;
  masterEndpoint?: RelationalDatabaseEndpoint;
  /** Describes the pending maintenance actions for the database. */
  pendingMaintenanceActions?: PendingMaintenanceAction[];
  /** The certificate associated with the database. */
  caCertificateIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseSchema: Schema<RelationalDatabase> = s.object<RelationalDatabase>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    supportCode: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeRelationalDatabaseSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    relationalDatabaseBlueprintId: s.optional(s.string()),
    relationalDatabaseBundleId: s.optional(s.string()),
    masterDatabaseName: s.optional(s.string()),
    hardware: s.optional(s.lazy(() => relationalDatabaseHardwareSchema)),
    state: s.optional(s.string()),
    secondaryAvailabilityZone: s.optional(s.string()),
    backupRetentionEnabled: s.optional(s.boolean()),
    pendingModifiedValues: s.optional(s.lazy(() => pendingModifiedRelationalDatabaseValuesSchema)),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    latestRestorableTime: s.optional(s.dateTime()),
    masterUsername: s.optional(s.string()),
    parameterApplyStatus: s.optional(s.string()),
    preferredBackupWindow: s.optional(s.string()),
    preferredMaintenanceWindow: s.optional(s.string()),
    publiclyAccessible: s.optional(s.boolean()),
    masterEndpoint: s.optional(s.lazy(() => relationalDatabaseEndpointSchema)),
    pendingMaintenanceActions: s.optional(s.array(s.lazy(() => pendingMaintenanceActionSchema))),
    caCertificateIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
