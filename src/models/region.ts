import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";
import {
  nameAmazonLightsailRegionsApiSchema,
  type NameAmazonLightsailRegionsApi,
} from "./name-amazon-lightsail-regions-api.js";

export type Region = {
  /** The continent code (NA, meaning North America). */
  continentCode?: string;
  /**
   * The description of the Amazon Web Services Region (This region is recommended to serve users in
   * the eastern United States and eastern Canada).
   */
  description?: string;
  /** The display name (Ohio). */
  displayName?: string;
  /** The region name (us-east-2). */
  name?: NameAmazonLightsailRegionsApi;
  /** The Availability Zones. Follows the format us-east-2a (case-sensitive). */
  availabilityZones?: AvailabilityZone[];
  /** The Availability Zones for databases. Follows the format us-east-2a (case-sensitive). */
  relationalDatabaseAvailabilityZones?: AvailabilityZone[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionSchema: Schema<Region> = s.object<Region>(
  {
    continentCode: s.optional(s.string()),
    description: s.optional(s.string()),
    displayName: s.optional(s.string()),
    name: s.optional(s.lazy(() => nameAmazonLightsailRegionsApiSchema)),
    availabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
    relationalDatabaseAvailabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
  },
  { additionalProperties: s.json() },
);
