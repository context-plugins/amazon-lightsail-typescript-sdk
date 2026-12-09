import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerImage = {
  /** The name of the container image. */
  image?: string;
  /** The digest of the container image. */
  digest?: string;
  /** The timestamp when the container image was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerImageSchema: Schema<ContainerImage> = s.object<ContainerImage>(
  {
    image: s.optional(s.string()),
    digest: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
