import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketCorsRule = {
  /**
   * A unique identifier for the CORS rule. The ID value can be up to 255 characters long. The IDs
   * help you find a rule in the configuration.
   */
  id?: string;
  /**
   * The HTTP methods that are allowed when accessing the bucket from the specified origin. Each
   * CORS rule must identify at least one origin and one method. You can use the following HTTP
   * methods: GET - Retrieves data from the server, such as downloading files or viewing content.
   * PUT - Uploads or replaces data on the server, such as uploading new files. POST - Sends data to
   * the server for processing, such as submitting forms or creating new resources. DELETE - Removes
   * data from the server, such as deleting files or resources. HEAD - Retrieves only the headers
   * from the server without the actual cont
   */
  allowedMethods: string[];
  /**
   * One or more origins you want customers to be able to access the bucket from. Each CORS rule
   * must identify at least one origin and one method.
   */
  allowedOrigins: string[];
  /**
   * Headers that are specified in the Access-Control-Request-Headers header. These headers are
   * allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3
   * returns any requested headers that are allowed.
   */
  allowedHeaders?: string[];
  /**
   * One or more headers in the response that you want customers to be able to access from their
   * applications (for example, from a JavaScript XMLHttpRequest object).
   */
  exposeHeaders?: string[];
  /**
   * The time in seconds that your browser is to cache the preflight response for the specified
   * resource. A CORS rule can have only one maxAgeSeconds element.
   */
  maxAgeSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCorsRuleSchema: Schema<BucketCorsRule> = s.object<BucketCorsRule>(
  {
    id: s.optional(s.string()),
    allowedMethods: s.array(s.string()),
    allowedOrigins: s.array(s.string()),
    allowedHeaders: s.optional(s.array(s.string())),
    exposeHeaders: s.optional(s.array(s.string())),
    maxAgeSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
