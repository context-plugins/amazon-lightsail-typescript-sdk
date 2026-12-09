import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit of measurement that's used for the cost estimate. */
export const PricingUnit = {
  Gb: "GB",
  Hrs: "Hrs",
  GbMo: "GB-Mo",
  Bundles: "Bundles",
  Queries: "Queries",
} as const;
export type PricingUnit = (typeof PricingUnit)[keyof typeof PricingUnit] | (string & {});

export const pricingUnitSchema: EnumSchema<PricingUnit> = s.enumOf<PricingUnit>(PricingUnit);
