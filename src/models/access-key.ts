import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeyLastUsedSchema, type AccessKeyLastUsed } from "./access-key-last-used.js";
import {
  statusAmazonLightsailBucketsApiSchema,
  type StatusAmazonLightsailBucketsApi,
} from "./status-amazon-lightsail-buckets-api.js";

export type AccessKey = {
  /** The ID of the access key. */
  accessKeyId?: string;
  /**
   * The secret access key used to sign requests. You should store the secret access key in a safe
   * location. We recommend that you delete the access key if the secret access key is compromised.
   */
  secretAccessKey?: string;
  /**
   * The status of the access key. A status of Active means that the key is valid, while Inactive
   * means it is not.
   */
  status?: StatusAmazonLightsailBucketsApi;
  /** The timestamp when the access key was created. */
  createdAt?: Date;
  lastUsed?: AccessKeyLastUsed;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeySchema: Schema<AccessKey> = s.object<AccessKey>(
  {
    accessKeyId: s.optional(s.string()),
    secretAccessKey: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonLightsailBucketsApiSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUsed: s.optional(s.lazy(() => accessKeyLastUsedSchema)),
  },
  { additionalProperties: s.json() },
);
