import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerServiceSchema, type ContainerService } from "./container-service.js";

export type CreateContainerServiceResult = {
  containerService?: ContainerService;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerServiceResultSchema: Schema<CreateContainerServiceResult> =
  s.object<CreateContainerServiceResult>(
    {
      containerService: s.optional(s.lazy(() => containerServiceSchema)),
    },
    { additionalProperties: s.json() },
  );
