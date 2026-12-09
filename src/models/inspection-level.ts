import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The inspection level of the bot control rule group. The following inspection levels are possible:
 * COMMON – Detects a variety of bots that identify themselves, such as web scraping frameworks,
 * search engines, and automated browsers. TARGETED – Includes the COMMON protections, and adds
 * detection for sophisticated bots that don't identify themselves. This level uses rate limiting,
 * CAPTCHA, and background browser challenges.
 */
export const InspectionLevel = {
  Common: "COMMON",
  Targeted: "TARGETED",
} as const;
export type InspectionLevel = (typeof InspectionLevel)[keyof typeof InspectionLevel] | (string & {});

export const inspectionLevelSchema: EnumSchema<InspectionLevel> = s.enumOf<InspectionLevel>(InspectionLevel);
