import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachDiskRequest = {
  /** The unique Lightsail disk name (my-disk). */
  diskName: string;
  /** The name of the Lightsail instance where you want to utilize the storage disk. */
  instanceName: string;
  /** The disk path to expose to the instance (/dev/xvdf). */
  diskPath: string;
  /**
   * A Boolean value used to determine the automatic mounting of a storage volume to a virtual
   * computer. The default value is False. This value only applies to Lightsail for Research
   * resources.
   */
  autoMounting?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachDiskRequestSchema: Schema<AttachDiskRequest> = s.object<AttachDiskRequest>(
  {
    diskName: s.string(),
    instanceName: s.string(),
    diskPath: s.string(),
    autoMounting: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
