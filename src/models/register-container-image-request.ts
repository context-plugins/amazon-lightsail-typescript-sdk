import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterContainerImageRequest = {
  /** The name of the container service for which to register a container image. */
  serviceName: string;
  /**
   * The label for the container image when it's registered to the container service. Use a
   * descriptive label that you can use to track the different versions of your registered container
   * images. Use the GetContainerImages action to return the container images registered to a
   * Lightsail container service. The label is the portion of the following image name example:
   * :container-service-1..1 If the name of your container service is mycontainerservice, and the
   * label that you specify is mystaticwebsite, then the name of the registered container image will
   * be :mycontainerservice.mystaticwebsite.1. The nu
   */
  label: string;
  /** The digest of the container image to be registered. */
  digest: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerContainerImageRequestSchema: Schema<RegisterContainerImageRequest> =
  s.object<RegisterContainerImageRequest>(
    {
      serviceName: s.string(),
      label: s.string(),
      digest: s.string(),
    },
    { additionalProperties: s.json() },
  );
