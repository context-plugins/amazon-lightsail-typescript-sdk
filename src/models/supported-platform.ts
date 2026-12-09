import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedPlatform = {
  LinuxUnix: "LINUX_UNIX",
  Windows: "WINDOWS",
} as const;
export type SupportedPlatform = (typeof SupportedPlatform)[keyof typeof SupportedPlatform] | (string & {});

export const supportedPlatformSchema: EnumSchema<SupportedPlatform> =
  s.enumOf<SupportedPlatform>(SupportedPlatform);
