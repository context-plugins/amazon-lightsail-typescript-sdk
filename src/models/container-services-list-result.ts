import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerServiceSchema, type ContainerService } from "./container-service.js";

export type ContainerServicesListResult = {
  /** An array of objects that describe one or more container services. */
  containerServices?: ContainerService[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServicesListResultSchema: Schema<ContainerServicesListResult> =
  s.object<ContainerServicesListResult>(
    {
      containerServices: s.optional(s.array(s.lazy(() => containerServiceSchema))),
    },
    { additionalProperties: s.json() },
  );
