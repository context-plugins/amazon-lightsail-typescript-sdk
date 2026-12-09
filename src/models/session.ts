import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Session = {
  /** The session name. */
  name?: string;
  /** The session URL. */
  url?: string;
  /** When true, this Boolean value indicates the primary session for the specified resource. */
  isPrimary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSchema: Schema<Session> = s.object<Session>(
  {
    name: s.optional(s.string()),
    url: s.optional(s.string()),
    isPrimary: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
