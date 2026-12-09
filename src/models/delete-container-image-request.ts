import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContainerImageRequest = {
  /** The name of the container service for which to delete a registered container image. */
  serviceName: string;
  /**
   * The name of the container image to delete from the container service. Use the
   * GetContainerImages action to get the name of the container images that are registered to a
   * container service. Container images sourced from your Lightsail container service, that are
   * registered and stored on your service, start with a colon (:). For example,
   * :container-service-1.mystaticwebsite.1. Container images sourced from a public registry like
   * Docker Hub don't start with a colon. For example, nginx:latest or nginx.
   */
  image: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContainerImageRequestSchema: Schema<DeleteContainerImageRequest> =
  s.object<DeleteContainerImageRequest>(
    {
      serviceName: s.string(),
      image: s.string(),
    },
    { additionalProperties: s.json() },
  );
