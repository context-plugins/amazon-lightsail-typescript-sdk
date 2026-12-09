import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRegionsRequest = {
  /**
   * A Boolean value indicating whether to also include Availability Zones in your get regions
   * request. Availability Zones are indicated with a letter: us-east-2a.
   */
  includeAvailabilityZones?: boolean;
  /**
   * A Boolean value indicating whether to also include Availability Zones for databases in your get
   * regions request. Availability Zones are indicated with a letter (us-east-2a).
   */
  includeRelationalDatabaseAvailabilityZones?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegionsRequestSchema: Schema<GetRegionsRequest> = s.object<GetRegionsRequest>(
  {
    includeAvailabilityZones: s.optional(s.boolean()),
    includeRelationalDatabaseAvailabilityZones: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
