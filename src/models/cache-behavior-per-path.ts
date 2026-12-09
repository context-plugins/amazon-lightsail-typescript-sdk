import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorCacheBehaviorPerPathSchema,
  type BehaviorCacheBehaviorPerPath,
} from "./behavior-cache-behavior-per-path.js";

export type CacheBehaviorPerPath = {
  /**
   * The path to a directory or file to cached, or not cache. Use an asterisk symbol to specify
   * wildcard directories (path/to/assets/*), and file types (*.html, *jpg, *js). Directories and
   * file paths are case-sensitive. Examples: Specify the following to cache all files in the
   * document root of an Apache web server running on a Lightsail instance. var/www/html/ Specify
   * the following file to cache only the index page in the document root of an Apache web server.
   * var/www/html/index.html Specify the following to cache only the .html files in the document
   * root of an Apache web server. var/www/html/*.htm
   */
  path?: string;
  /**
   * The cache behavior for the specified path. You can specify one of the following per-path cache
   * behaviors: cache - This behavior caches the specified path. dont-cache - This behavior doesn't
   * cache the specified path.
   */
  behavior?: BehaviorCacheBehaviorPerPath;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacheBehaviorPerPathSchema: Schema<CacheBehaviorPerPath> = s.object<CacheBehaviorPerPath>(
  {
    path: s.optional(s.string()),
    behavior: s.optional(s.lazy(() => behaviorCacheBehaviorPerPathSchema)),
  },
  { additionalProperties: s.json() },
);
