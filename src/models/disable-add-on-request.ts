import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addOnTypeDisableAddOnRequestSchema,
  type AddOnTypeDisableAddOnRequest,
} from "./add-on-type-disable-add-on-request.js";

export type DisableAddOnRequest = {
  /** The add-on type to disable. */
  addOnType: AddOnTypeDisableAddOnRequest;
  /** The name of the source resource for which to disable the add-on. */
  resourceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableAddOnRequestSchema: Schema<DisableAddOnRequest> = s.object<DisableAddOnRequest>(
  {
    addOnType: addOnTypeDisableAddOnRequestSchema,
    resourceName: s.string(),
  },
  { additionalProperties: s.json() },
);
