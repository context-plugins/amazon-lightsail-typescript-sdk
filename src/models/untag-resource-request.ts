import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /** The name of the resource from which you are removing a tag. */
  resourceName: string;
  /** The Amazon Resource Name (ARN) of the resource from which you want to remove a tag. */
  resourceArn?: string;
  /** The tag keys to delete from the specified resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceName: s.string(),
    resourceArn: s.optional(s.string()),
    tagKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
