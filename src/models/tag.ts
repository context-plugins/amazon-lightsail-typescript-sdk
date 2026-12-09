import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * The key of the tag. Constraints: Tag keys accept a maximum of 128 letters, numbers, spaces in
   * UTF-8, or the following characters: + - = . _ : / \@
   */
  key?: string;
  /**
   * The value of the tag. Constraints: Tag values accept a maximum of 256 letters, numbers, spaces
   * in UTF-8, or the following characters: + - = . _ : / \@
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
