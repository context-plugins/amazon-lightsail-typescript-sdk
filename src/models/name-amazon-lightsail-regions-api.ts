import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The region name (us-east-2). */
export const NameAmazonLightsailRegionsApi = {
  UsEast1: "us-east-1",
  UsEast2: "us-east-2",
  UsWest1: "us-west-1",
  UsWest2: "us-west-2",
  EuWest1: "eu-west-1",
  EuWest2: "eu-west-2",
  EuWest3: "eu-west-3",
  EuCentral1: "eu-central-1",
  EuNorth1: "eu-north-1",
  EuSouth2: "eu-south-2",
  CaCentral1: "ca-central-1",
  ApEast1: "ap-east-1",
  ApSouth1: "ap-south-1",
  ApSoutheast1: "ap-southeast-1",
  ApSoutheast2: "ap-southeast-2",
  ApNortheast1: "ap-northeast-1",
  ApNortheast2: "ap-northeast-2",
  ApSoutheast3: "ap-southeast-3",
  ApSoutheast5: "ap-southeast-5",
  SaEast1: "sa-east-1",
} as const;
export type NameAmazonLightsailRegionsApi =
  | (typeof NameAmazonLightsailRegionsApi)[keyof typeof NameAmazonLightsailRegionsApi]
  | (string & {});

export const nameAmazonLightsailRegionsApiSchema: EnumSchema<NameAmazonLightsailRegionsApi> =
  s.enumOf<NameAmazonLightsailRegionsApi>(NameAmazonLightsailRegionsApi);
