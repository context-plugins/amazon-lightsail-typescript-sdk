import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cookieObjectSchema, type CookieObject } from "./cookie-object.js";
import { headerObjectSchema, type HeaderObject } from "./header-object.js";
import { queryStringObjectSchema, type QueryStringObject } from "./query-string-object.js";

export type CacheSettings = {
  /**
   * The default amount of time that objects stay in the distribution's cache before the
   * distribution forwards another request to the origin to determine whether the content has been
   * updated. The value specified applies only when the origin does not add HTTP headers such as
   * Cache-Control max-age, Cache-Control s-maxage, and Expires to objects.
   */
  defaultTtl?: number;
  /**
   * The minimum amount of time that objects stay in the distribution's cache before the
   * distribution forwards another request to the origin to determine whether the object has been
   * updated. A value of 0 must be specified for minimumTTL if the distribution is configured to
   * forward all headers to the origin.
   */
  minimumTtl?: number;
  /**
   * The maximum amount of time that objects stay in the distribution's cache before the
   * distribution forwards another request to the origin to determine whether the object has been
   * updated. The value specified applies only when the origin adds HTTP headers such as
   * Cache-Control max-age, Cache-Control s-maxage, and Expires to objects.
   */
  maximumTtl?: number;
  /**
   * The HTTP methods that are processed and forwarded to the distribution's origin. You can specify
   * the following options: GET,HEAD - The distribution forwards the GET and HEAD methods.
   * GET,HEAD,OPTIONS - The distribution forwards the GET, HEAD, and OPTIONS methods.
   * GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE - The distribution forwards the GET, HEAD, OPTIONS, PUT,
   * PATCH, POST, and DELETE methods. If you specify the third option, you might need to restrict
   * access to your distribution's origin so users can't perform operations that you don't want them
   * to. For example, you might not want users to have pe
   */
  allowedHttpMethods?: string;
  /**
   * The HTTP method responses that are cached by your distribution. You can specify the following
   * options: GET,HEAD - The distribution caches responses to the GET and HEAD methods.
   * GET,HEAD,OPTIONS - The distribution caches responses to the GET, HEAD, and OPTIONS methods.
   */
  cachedHttpMethods?: string;
  forwardedCookies?: CookieObject;
  forwardedHeaders?: HeaderObject;
  forwardedQueryStrings?: QueryStringObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacheSettingsSchema: Schema<CacheSettings> = s.object<CacheSettings>(
  {
    defaultTtl: s.optional(s.int()),
    minimumTtl: s.optional(s.int()),
    maximumTtl: s.optional(s.int()),
    allowedHttpMethods: s.optional(s.string()),
    cachedHttpMethods: s.optional(s.string()),
    forwardedCookies: s.optional(s.lazy(() => cookieObjectSchema)),
    forwardedHeaders: s.optional(s.lazy(() => headerObjectSchema)),
    forwardedQueryStrings: s.optional(s.lazy(() => queryStringObjectSchema)),
    _keysMap: {
      defaultTtl: "defaultTTL",
      minimumTtl: "minimumTTL",
      maximumTtl: "maximumTTL",
      allowedHttpMethods: "allowedHTTPMethods",
      cachedHttpMethods: "cachedHTTPMethods",
    },
  },
  { additionalProperties: s.json() },
);
