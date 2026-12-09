import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionSchema, type Region } from "./region.js";

export type GetRegionsResult = {
  /** An array of key-value pairs containing information about your get regions request. */
  regions?: Region[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRegionsResultSchema: Schema<GetRegionsResult> = s.object<GetRegionsResult>(
  {
    regions: s.optional(s.array(s.lazy(() => regionSchema))),
  },
  { additionalProperties: s.json() },
);
