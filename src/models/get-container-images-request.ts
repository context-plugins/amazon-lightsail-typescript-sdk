import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContainerImagesRequest = {
  /** The name of the container service for which to return registered container images. */
  serviceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerImagesRequestSchema: Schema<GetContainerImagesRequest> =
  s.object<GetContainerImagesRequest>(
    {
      serviceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
