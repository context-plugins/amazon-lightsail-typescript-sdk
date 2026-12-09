import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationalDatabaseHardware = {
  /** The number of vCPUs for the database. */
  cpuCount?: number;
  /** The size of the disk for the database. */
  diskSizeInGb?: number;
  /** The amount of RAM in GB for the database. */
  ramSizeInGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationalDatabaseHardwareSchema: Schema<RelationalDatabaseHardware> =
  s.object<RelationalDatabaseHardware>(
    {
      cpuCount: s.optional(s.int()),
      diskSizeInGb: s.optional(s.int()),
      ramSizeInGb: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
