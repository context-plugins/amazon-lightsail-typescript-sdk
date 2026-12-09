import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /** The name of the resource to which you are adding tags. */
  resourceName: string;
  /** The Amazon Resource Name (ARN) of the resource to which you want to add a tag. */
  resourceArn?: string;
  /** The tag key and optional value. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceName: s.string(),
    resourceArn: s.optional(s.string()),
    tags: s.array(s.lazy(() => tagSchema)),
  },
  { additionalProperties: s.json() },
);
