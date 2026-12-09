import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The cache behavior for the specified path. You can specify one of the following per-path cache
 * behaviors: cache - This behavior caches the specified path. dont-cache - This behavior doesn't
 * cache the specified path.
 */
export const BehaviorCacheBehaviorPerPath = {
  DontCache: "dont-cache",
  Cache: "cache",
} as const;
export type BehaviorCacheBehaviorPerPath =
  | (typeof BehaviorCacheBehaviorPerPath)[keyof typeof BehaviorCacheBehaviorPerPath]
  | (string & {});

export const behaviorCacheBehaviorPerPathSchema: EnumSchema<BehaviorCacheBehaviorPerPath> =
  s.enumOf<BehaviorCacheBehaviorPerPath>(BehaviorCacheBehaviorPerPath);
