import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateKeyPairRequest = {
  /** The name for your new key pair. */
  keyPairName: string;
  /**
   * The tag keys and optional values to add to the resource during create. Use the TagResource
   * action to tag a resource after it's created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createKeyPairRequestSchema: Schema<CreateKeyPairRequest> = s.object<CreateKeyPairRequest>(
  {
    keyPairName: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
