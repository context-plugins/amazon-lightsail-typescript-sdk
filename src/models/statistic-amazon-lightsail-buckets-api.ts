import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatisticAmazonLightsailBucketsApi = {
  Minimum: "Minimum",
  Maximum: "Maximum",
  Sum: "Sum",
  Average: "Average",
  SampleCount: "SampleCount",
} as const;
export type StatisticAmazonLightsailBucketsApi =
  | (typeof StatisticAmazonLightsailBucketsApi)[keyof typeof StatisticAmazonLightsailBucketsApi]
  | (string & {});

export const statisticAmazonLightsailBucketsApiSchema: EnumSchema<StatisticAmazonLightsailBucketsApi> =
  s.enumOf<StatisticAmazonLightsailBucketsApi>(StatisticAmazonLightsailBucketsApi);
