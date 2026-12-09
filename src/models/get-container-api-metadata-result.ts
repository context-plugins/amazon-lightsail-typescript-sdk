import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContainerApiMetadataResult = {
  /**
   * Metadata about Lightsail containers, such as the current version of the Lightsail Control
   * (lightsailctl) plugin.
   */
  metadata?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerApiMetadataResultSchema: Schema<GetContainerApiMetadataResult> =
  s.object<GetContainerApiMetadataResult>(
    {
      metadata: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
