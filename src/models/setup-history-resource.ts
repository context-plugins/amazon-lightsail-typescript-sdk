import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";
import {
  resourceTypeAmazonLightsailSetupApiSchema,
  type ResourceTypeAmazonLightsailSetupApi,
} from "./resource-type-amazon-lightsail-setup-api.js";

export type SetupHistoryResource = {
  /** The name of the Lightsail resource. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the Lightsail resource. */
  arn?: string;
  /** The timestamp for when the resource was created. */
  createdAt?: Date;
  location?: ResourceLocation;
  /** The Lightsail resource type. For example, Instance. */
  resourceType?: ResourceTypeAmazonLightsailSetupApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setupHistoryResourceSchema: Schema<SetupHistoryResource> = s.object<SetupHistoryResource>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    location: s.optional(s.lazy(() => resourceLocationSchema)),
    resourceType: s.optional(s.lazy(() => resourceTypeAmazonLightsailSetupApiSchema)),
  },
  { additionalProperties: s.json() },
);
