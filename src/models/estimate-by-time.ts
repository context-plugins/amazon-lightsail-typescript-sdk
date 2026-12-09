import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";
import { pricingUnitSchema, type PricingUnit } from "./pricing-unit.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";

export type EstimateByTime = {
  /** The amount of cost or usage that's measured for the cost estimate. */
  usageCost?: number;
  /** The unit of measurement that's used for the cost estimate. */
  pricingUnit?: PricingUnit;
  /**
   * The number of pricing units used to calculate the total number of hours. For example, 1 unit
   * equals 1 hour.
   */
  unit?: number;
  /** The currency of the estimate in USD. */
  currency?: Currency;
  timePeriod?: TimePeriod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const estimateByTimeSchema: Schema<EstimateByTime> = s.object<EstimateByTime>(
  {
    usageCost: s.optional(s.float64()),
    pricingUnit: s.optional(s.lazy(() => pricingUnitSchema)),
    unit: s.optional(s.float64()),
    currency: s.optional(s.lazy(() => currencySchema)),
    timePeriod: s.optional(s.lazy(() => timePeriodSchema)),
  },
  { additionalProperties: s.json() },
);
