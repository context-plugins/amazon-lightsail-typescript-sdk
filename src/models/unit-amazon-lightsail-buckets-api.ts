import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The unit for the metric data request. Valid units depend on the metric data being requested. For
 * the valid units with each available metric, see the metricName parameter.
 */
export const UnitAmazonLightsailBucketsApi = {
  Seconds: "Seconds",
  Microseconds: "Microseconds",
  Milliseconds: "Milliseconds",
  Bytes: "Bytes",
  Kilobytes: "Kilobytes",
  Megabytes: "Megabytes",
  Gigabytes: "Gigabytes",
  Terabytes: "Terabytes",
  Bits: "Bits",
  Kilobits: "Kilobits",
  Megabits: "Megabits",
  Gigabits: "Gigabits",
  Terabits: "Terabits",
  Percent: "Percent",
  Count: "Count",
  BytesSecond: "Bytes/Second",
  KilobytesSecond: "Kilobytes/Second",
  MegabytesSecond: "Megabytes/Second",
  GigabytesSecond: "Gigabytes/Second",
  TerabytesSecond: "Terabytes/Second",
  BitsSecond: "Bits/Second",
  KilobitsSecond: "Kilobits/Second",
  MegabitsSecond: "Megabits/Second",
  GigabitsSecond: "Gigabits/Second",
  TerabitsSecond: "Terabits/Second",
  CountSecond: "Count/Second",
  None: "None",
} as const;
export type UnitAmazonLightsailBucketsApi =
  | (typeof UnitAmazonLightsailBucketsApi)[keyof typeof UnitAmazonLightsailBucketsApi]
  | (string & {});

export const unitAmazonLightsailBucketsApiSchema: EnumSchema<UnitAmazonLightsailBucketsApi> =
  s.enumOf<UnitAmazonLightsailBucketsApi>(UnitAmazonLightsailBucketsApi);
