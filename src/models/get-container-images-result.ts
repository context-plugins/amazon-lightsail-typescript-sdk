import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerImageSchema, type ContainerImage } from "./container-image.js";

export type GetContainerImagesResult = {
  /**
   * An array of objects that describe container images that are registered to the container
   * service.
   */
  containerImages?: ContainerImage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerImagesResultSchema: Schema<GetContainerImagesResult> =
  s.object<GetContainerImagesResult>(
    {
      containerImages: s.optional(s.array(s.lazy(() => containerImageSchema))),
    },
    { additionalProperties: s.json() },
  );
