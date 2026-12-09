import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wafRuleSchema, type WafRule } from "./waf-rule.js";

export type WafConfig = {
  /** Specifies whether WAF is enabled for the distribution. */
  isWafEnabled?: boolean;
  /** An array of objects that describe the WAF rule groups enabled for the distribution. */
  wafRules?: WafRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafConfigSchema: Schema<WafConfig> = s.object<WafConfig>(
  {
    isWafEnabled: s.optional(s.boolean()),
    wafRules: s.optional(s.array(s.lazy(() => wafRuleSchema))),
  },
  { additionalProperties: s.json() },
);
