import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeySchema, type AccessKey } from "./access-key.js";

export type GetBucketAccessKeysResult = {
  /** An object that describes the access keys for the specified bucket. */
  accessKeys?: AccessKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketAccessKeysResultSchema: Schema<GetBucketAccessKeysResult> =
  s.object<GetBucketAccessKeysResult>(
    {
      accessKeys: s.optional(s.array(s.lazy(() => accessKeySchema))),
    },
    { additionalProperties: s.json() },
  );
