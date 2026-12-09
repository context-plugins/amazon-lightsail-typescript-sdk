import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The cache behavior of the distribution. The following cache behaviors can be specified: cache -
 * This option is best for static sites. When specified, your distribution caches and serves your
 * entire website as static content. This behavior is ideal for websites with static content that
 * doesn't change depending on who views it, or for websites that don't use cookies, headers, or
 * query strings to personalize content. dont-cache - This option is best for sites that serve a mix
 * of static and dynamic content. When specified, your distribution caches and serve only the
 * content that is specified in th
 */
export const Behavior = {
  DontCache: "dont-cache",
  Cache: "cache",
} as const;
export type Behavior = (typeof Behavior)[keyof typeof Behavior] | (string & {});

export const behaviorSchema: EnumSchema<Behavior> = s.enumOf<Behavior>(Behavior);
