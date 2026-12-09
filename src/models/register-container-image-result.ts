import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerImageSchema, type ContainerImage } from "./container-image.js";

export type RegisterContainerImageResult = {
  containerImage?: ContainerImage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerContainerImageResultSchema: Schema<RegisterContainerImageResult> =
  s.object<RegisterContainerImageResult>(
    {
      containerImage: s.optional(s.lazy(() => containerImageSchema)),
    },
    { additionalProperties: s.json() },
  );
