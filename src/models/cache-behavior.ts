import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorSchema, type Behavior } from "./behavior.js";

export type CacheBehavior = {
  /**
   * The cache behavior of the distribution. The following cache behaviors can be specified: cache -
   * This option is best for static sites. When specified, your distribution caches and serves your
   * entire website as static content. This behavior is ideal for websites with static content that
   * doesn't change depending on who views it, or for websites that don't use cookies, headers, or
   * query strings to personalize content. dont-cache - This option is best for sites that serve a
   * mix of static and dynamic content. When specified, your distribution caches and serve only the
   * content that is specified in th
   */
  behavior?: Behavior;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacheBehaviorSchema: Schema<CacheBehavior> = s.object<CacheBehavior>(
  {
    behavior: s.optional(s.lazy(() => behaviorSchema)),
  },
  { additionalProperties: s.json() },
);
