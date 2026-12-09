import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the access key. A status of Active means that the key is valid, while Inactive
 * means it is not.
 */
export const StatusAmazonLightsailBucketsApi = {
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusAmazonLightsailBucketsApi =
  | (typeof StatusAmazonLightsailBucketsApi)[keyof typeof StatusAmazonLightsailBucketsApi]
  | (string & {});

export const statusAmazonLightsailBucketsApiSchema: EnumSchema<StatusAmazonLightsailBucketsApi> =
  s.enumOf<StatusAmazonLightsailBucketsApi>(StatusAmazonLightsailBucketsApi);
