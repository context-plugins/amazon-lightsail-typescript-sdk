import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerServicePowerSchema, type ContainerServicePower } from "./container-service-power.js";

export type GetContainerServicePowersResult = {
  /** An array of objects that describe the powers that can be specified for a container service. */
  powers?: ContainerServicePower[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerServicePowersResultSchema: Schema<GetContainerServicePowersResult> =
  s.object<GetContainerServicePowersResult>(
    {
      powers: s.optional(s.array(s.lazy(() => containerServicePowerSchema))),
    },
    { additionalProperties: s.json() },
  );
