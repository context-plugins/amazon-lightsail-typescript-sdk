import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContainerServicesRequest = {
  /**
   * The name of the container service for which to return information. When omitted, the response
   * includes all of your container services in the Amazon Web Services Region where the request is
   * made.
   */
  serviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerServicesRequestSchema: Schema<GetContainerServicesRequest> =
  s.object<GetContainerServicesRequest>(
    {
      serviceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
