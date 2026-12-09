import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating system platform (either Linux/Unix-based or Windows Server-based) of the blueprint.
 */
export const Platform = {
  LinuxUnix: "LINUX_UNIX",
  Windows: "WINDOWS",
} as const;
export type Platform = (typeof Platform)[keyof typeof Platform] | (string & {});

export const platformSchema: EnumSchema<Platform> = s.enumOf<Platform>(Platform);
