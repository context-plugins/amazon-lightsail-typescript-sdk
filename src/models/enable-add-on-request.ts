import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnRequestSchema, type AddOnRequest } from "./add-on-request.js";

export type EnableAddOnRequest = {
  /** The name of the source resource for which to enable or modify the add-on. */
  resourceName: string;
  addOnRequest: AddOnRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableAddOnRequestSchema: Schema<EnableAddOnRequest> = s.object<EnableAddOnRequest>(
  {
    resourceName: s.string(),
    addOnRequest: addOnRequestSchema,
  },
  { additionalProperties: s.json() },
);
