import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The database software of the database blueprint (for example, MySQL). */
export const Engine = {
  Mysql: "mysql",
} as const;
export type Engine = (typeof Engine)[keyof typeof Engine] | (string & {});

export const engineSchema: EnumSchema<Engine> = s.enumOf<Engine>(Engine);
