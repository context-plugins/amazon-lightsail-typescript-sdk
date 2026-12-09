import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diskSchema, type Disk } from "./disk.js";

export type InstanceHardware = {
  /** The number of vCPUs the instance has. */
  cpuCount?: number;
  /** The disks attached to the instance. */
  disks?: Disk[];
  /** The amount of RAM in GB on the instance (1.0). */
  ramSizeInGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceHardwareSchema: Schema<InstanceHardware> = s.object<InstanceHardware>(
  {
    cpuCount: s.optional(s.int()),
    disks: s.optional(s.array(s.lazy(() => diskSchema))),
    ramSizeInGb: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
