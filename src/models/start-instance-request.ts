import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceAttributeUpdatesSchema,
  type InstanceAttributeUpdates,
} from "./instance-attribute-updates.js";

export type StartInstanceRequest = {
  /** The name of the instance (a virtual private server) to start. */
  instanceName: string;
  attributeUpdates?: InstanceAttributeUpdates;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startInstanceRequestSchema: Schema<StartInstanceRequest> = s.object<StartInstanceRequest>(
  {
    instanceName: s.string(),
    attributeUpdates: s.optional(s.lazy(() => instanceAttributeUpdatesSchema)),
  },
  { additionalProperties: s.json() },
);
