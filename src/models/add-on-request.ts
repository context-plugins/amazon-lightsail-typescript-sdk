import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addOnTypeSchema, type AddOnType } from "./add-on-type.js";
import {
  autoSnapshotAddOnRequestSchema,
  type AutoSnapshotAddOnRequest,
} from "./auto-snapshot-add-on-request.js";
import {
  stopInstanceOnIdleRequestSchema,
  type StopInstanceOnIdleRequest,
} from "./stop-instance-on-idle-request.js";

export type AddOnRequest = {
  /** The add-on type. */
  addOnType: AddOnType;
  autoSnapshotAddOnRequest?: AutoSnapshotAddOnRequest;
  stopInstanceOnIdleRequest?: StopInstanceOnIdleRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addOnRequestSchema: Schema<AddOnRequest> = s.object<AddOnRequest>(
  {
    addOnType: addOnTypeSchema,
    autoSnapshotAddOnRequest: s.optional(s.lazy(() => autoSnapshotAddOnRequestSchema)),
    stopInstanceOnIdleRequest: s.optional(s.lazy(() => stopInstanceOnIdleRequestSchema)),
  },
  { additionalProperties: s.json() },
);
