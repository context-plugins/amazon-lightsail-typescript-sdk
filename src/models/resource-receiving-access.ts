import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceReceivingAccess = {
  /** The name of the Lightsail instance. */
  name?: string;
  /** The Lightsail resource type (for example, Instance). */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceReceivingAccessSchema: Schema<ResourceReceivingAccess> =
  s.object<ResourceReceivingAccess>(
    {
      name: s.optional(s.string()),
      resourceType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
