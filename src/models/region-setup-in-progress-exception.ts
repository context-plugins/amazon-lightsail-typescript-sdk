import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionSetupInProgressException = {
  code?: string;
  /** Regions and Availability Zones for Lightsail */
  docs?: string;
  message?: string;
  /**
   * Opt-in Regions typically take a few minutes to finish setting up before you can work with them.
   * Wait a few minutes and try again.
   */
  tip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionSetupInProgressExceptionSchema: Schema<RegionSetupInProgressException> =
  s.object<RegionSetupInProgressException>(
    {
      code: s.optional(s.string()),
      docs: s.optional(s.string()),
      message: s.optional(s.string()),
      tip: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
