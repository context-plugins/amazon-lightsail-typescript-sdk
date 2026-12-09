import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerServicePower = {
  /** The ID of the power (nano-1). */
  powerId?: string;
  /** The monthly price of the power in USD. */
  price?: number;
  /** The number of vCPUs included in the power. */
  cpuCount?: number;
  /** The amount of RAM (in GB) of the power. */
  ramSizeInGb?: number;
  /** The friendly name of the power (nano). */
  name?: string;
  /**
   * A Boolean value indicating whether the power is active and can be specified for container
   * services.
   */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServicePowerSchema: Schema<ContainerServicePower> = s.object<ContainerServicePower>(
  {
    powerId: s.optional(s.string()),
    price: s.optional(s.float64()),
    cpuCount: s.optional(s.float64()),
    ramSizeInGb: s.optional(s.float64()),
    name: s.optional(s.string()),
    isActive: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
