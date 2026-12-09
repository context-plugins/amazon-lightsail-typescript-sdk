import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceAccessDetailsSchema, type InstanceAccessDetails } from "./instance-access-details.js";

export type GetInstanceAccessDetailsResult = {
  accessDetails?: InstanceAccessDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceAccessDetailsResultSchema: Schema<GetInstanceAccessDetailsResult> =
  s.object<GetInstanceAccessDetailsResult>(
    {
      accessDetails: s.optional(s.lazy(() => instanceAccessDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
