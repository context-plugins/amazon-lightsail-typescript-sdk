import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inspectionLevelSchema, type InspectionLevel } from "./inspection-level.js";

export type WafBotControlConfig = {
  /**
   * The inspection level of the bot control rule group. The following inspection levels are
   * possible: COMMON – Detects a variety of bots that identify themselves, such as web scraping
   * frameworks, search engines, and automated browsers. TARGETED – Includes the COMMON protections,
   * and adds detection for sophisticated bots that don't identify themselves. This level uses rate
   * limiting, CAPTCHA, and background browser challenges.
   */
  inspectionLevel?: InspectionLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wafBotControlConfigSchema: Schema<WafBotControlConfig> = s.object<WafBotControlConfig>(
  {
    inspectionLevel: s.optional(s.lazy(() => inspectionLevelSchema)),
  },
  { additionalProperties: s.json() },
);
