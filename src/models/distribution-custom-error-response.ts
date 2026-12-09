import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DistributionCustomErrorResponse = {
  /**
   * The HTTP error code from the origin that triggers the custom error response (for example, 403
   * or 404).
   */
  errorCode?: number;
  /**
   * The HTTP status code that the distribution returns to the viewer for the custom error response.
   */
  responseCode?: string;
  /**
   * The path to the custom error page that the distribution returns to the viewer (for example,
   * /404.html). The path must begin with a forward slash (/) and reference an object that is
   * available from the origin.
   */
  responsePagePath?: string;
  /**
   * The minimum time, in seconds, that the distribution caches the custom error response before
   * requesting the object again from the origin. If you don't specify a value, the default is 10
   * seconds.
   */
  errorCachingMinTtl?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionCustomErrorResponseSchema: Schema<DistributionCustomErrorResponse> =
  s.object<DistributionCustomErrorResponse>(
    {
      errorCode: s.optional(s.int()),
      responseCode: s.optional(s.string()),
      responsePagePath: s.optional(s.string()),
      errorCachingMinTtl: s.optional(s.int()),
      _keysMap: {
        errorCachingMinTtl: "errorCachingMinTTL",
      },
    },
    { additionalProperties: s.json() },
  );
