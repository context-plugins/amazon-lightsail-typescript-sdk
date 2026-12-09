import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wafAcfpConfigSchema, type WafAcfpConfig } from "./waf-acfp-config.js";
import { wafAtpConfigSchema, type WafAtpConfig } from "./waf-atp-config.js";
import { wafBotControlConfigSchema, type WafBotControlConfig } from "./waf-bot-control-config.js";

export type WafRule = {
  /**
   * The name of the WAF rule group (for example, AWSManagedRulesCommonRuleSet). For the WAF rule
   * groups that you can specify for each bundle, see the wafRules parameter of the
   * CreateDistribution action.
   */
  name: string;
  atpConfig?: WafAtpConfig;
  acfpConfig?: WafAcfpConfig;
  botControlConfig?: WafBotControlConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafRuleSchema: Schema<WafRule> = s.object<WafRule>(
  {
    name: s.string(),
    atpConfig: s.optional(s.lazy(() => wafAtpConfigSchema)),
    acfpConfig: s.optional(s.lazy(() => wafAcfpConfigSchema)),
    botControlConfig: s.optional(s.lazy(() => wafBotControlConfigSchema)),
  },
  { additionalProperties: s.json() },
);
